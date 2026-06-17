import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AIService {
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  private async getAccessToken(): Promise<string> {
    // Проверяем, не истёк ли токен (действует 30 минут)
    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    const apiKey = process.env.GIGACHAT_API_KEY;
    if (!apiKey) {
      throw new Error('GIGACHAT_API_KEY не настроен');
    }

    try {
      const response = await axios.post(
        'https://ngw.devices.sberbank.ru:9443/api/v2/oauth',
        { scope: 'GIGACHAT_API_PERS' },
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json',
            'RqUID': this.generateUUID(),
            'Authorization': `Basic ${apiKey}`,
          },
          httpsAgent: new (require('https').Agent)({
            rejectUnauthorized: false, // GigaChat использует самоподписанный сертификат
          }),
        }
      );

      this.accessToken = response.data.access_token;
      // Токен действует 30 минут, обновляем за 1 минуту до истечения
      this.tokenExpiry = Date.now() + (response.data.expires_at * 1000) - 60000;
      
      return this.accessToken;
    } catch (error) {
      console.error('Ошибка получения токена GigaChat:', error.response?.data || error.message);
      throw new Error('Не удалось получить токен GigaChat');
    }
  }

  private generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  private async makeRequest(messages: any[]): Promise<string> {
    const token = await this.getAccessToken();

    try {
      const response = await axios.post(
        'https://gigachat.devices.sberbank.ru/api/v1/chat/completions',
        {
          model: 'GigaChat',
          messages: messages,
          temperature: 0.7,
          max_tokens: 2000,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          httpsAgent: new (require('https').Agent)({
            rejectUnauthorized: false,
          }),
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('Ошибка GigaChat API:', error.response?.data || error.message);
      throw new Error('Ошибка при запросе к GigaChat');
    }
  }

  async analyzeGoal(goal: string) {
    return this.makeRequest([
      { role: 'system', content: 'Ты — AI-коуч по достижению целей. Помогай пользователям разбивать цели на шаги и мотивируй их. Отвечай на русском языке.' },
      { role: 'user', content: `Проанализируй мою цель и предложи план действий: ${goal}` }
    ]);
  }

  async generateDailyTasks(goal: string) {
    return this.makeRequest([
      { role: 'system', content: 'Ты — AI-коуч. Сгенерируй 3 конкретные задачи на сегодня для достижения цели. Отвечай на русском языке.' },
      { role: 'user', content: `Моя цель: ${goal}` }
    ]);
  }

  async getMotivation() {
    return this.makeRequest([
      { role: 'system', content: 'Ты — мотивационный коуч. Дай короткую мотивирующую речь на русском языке.' },
      { role: 'user', content: 'Мотивируй меня достигать моих целей!' }
    ]);
  }

  async createRoadmap(goal: string, weeks: number) {
    return this.makeRequest([
      { role: 'system', content: 'Ты — AI-коуч. Создай детальный план достижения цели по неделям. Отвечай на русском языке.' },
      { role: 'user', content: `Создай дорожную карту для цели "${goal}" на ${weeks} недель` }
    ]);
  }

  async weeklyReport(goals: string[], completedTasks: string[]) {
    return this.makeRequest([
      { role: 'system', content: 'Ты — AI-коуч. Проанализируй прогресс пользователя за неделю и дай рекомендации. Отвечай на русском языке.' },
      { role: 'user', content: `Мои цели: ${goals.join(', ')}\nВыполненные задачи: ${completedTasks.join(', ')}\nДай отчёт и советы.` }
    ]);
  }
}