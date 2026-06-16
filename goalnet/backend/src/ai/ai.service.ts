import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '@prisma/prisma.service';

export interface GoalAnalysisResult {
  mainGoal: string;
  category: string;
  clarity: number;
  subGoals: Array<{
    title: string;
    description: string;
    estimatedWeeks: number;
  }>;
  challenges: string[];
  resources: string[];
  suggestedFirstStep: string;
}

export interface RoadmapResult {
  phases: Array<{
    phase: number;
    title: string;
    duration: string;
    objectives: string[];
    deliverables: string[];
    milestones: string[];
  }>;
  totalDuration: string;
  estimatedCompletion: string;
}

export interface DailyTasksResult {
  tasks: Array<{
    type: 'LEARNING' | 'ACTION' | 'REFLECTION';
    title: string;
    description: string;
    xpReward: number;
    estimatedTime: string;
    resources: string[];
  }>;
}

@Injectable()
export class AIService {
  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  async analyzeGoal(goalText: string, category?: string): Promise<GoalAnalysisResult> {
    // В MVP без OpenAI ключа - возвращаем шаблонный анализ
    // В production - интеграция с OpenAI/Claude API

    const categoryMap: Record<string, string> = {
      'business': 'Бизнес',
      'programming': 'Программирование',
      'sport': 'Спорт',
      'self_development': 'Саморазвитие',
      'finance': 'Финансы',
      'health': 'Здоровье',
      'education': 'Образование',
      'career': 'Карьера',
    };

    return {
      mainGoal: goalText,
      category: category || 'OTHER',
      clarity: Math.floor(Math.random() * 3) + 7, // 7-10
      subGoals: [
        {
          title: 'Подготовительный этап',
          description: 'Изучить основы и собрать необходимую информацию',
          estimatedWeeks: 2,
        },
        {
          title: 'Планирование',
          description: 'Разработать детальный план действий',
          estimatedWeeks: 3,
        },
        {
          title: 'Практическая реализация',
          description: 'Начать выполнение ключевых задач',
          estimatedWeeks: 6,
        },
        {
          title: 'Оптимизация',
          description: 'Улучшить процессы на основе обратной связи',
          estimatedWeeks: 4,
        },
        {
          title: 'Масштабирование',
          description: 'Расширить результаты и закрепить достижения',
          estimatedWeeks: 4,
        },
      ],
      challenges: [
        'Необходимость постоянной мотивации',
        'Ограниченность временных ресурсов',
        'Возможные непредвиденные препятствия',
      ],
      resources: [
        'Онлайн-курсы по теме',
        'Книги и статьи',
        'Менторство и консультации',
        'Сообщества единомышленников',
      ],
      suggestedFirstStep: 'Начните с изучения основ и определения конкретных метрик успеха',
    };
  }

  async generateRoadmap(goalTitle: string, description?: string, category?: string): Promise<RoadmapResult> {
    const now = new Date();
    const completionDate = new Date(now.setMonth(now.getMonth() + 6));

    return {
      phases: [
        {
          phase: 1,
          title: 'Исследование и подготовка',
          duration: '2-3 недели',
          objectives: ['Изучить рынок', 'Определить нишу', 'Собрать команду'],
          deliverables: ['Отчет об исследовании', 'План действий'],
          milestones: ['Завершение анализа', 'Утверждение направления'],
        },
        {
          phase: 2,
          title: 'Разработка MVP',
          duration: '4-6 недель',
          objectives: ['Создать прототип', 'Протестировать гипотезы'],
          deliverables: ['Рабочий прототип', 'Отчет о тестировании'],
          milestones: ['Готовность MVP', 'Первые результаты'],
        },
        {
          phase: 3,
          title: 'Запуск и масштабирование',
          duration: '6-8 недель',
          objectives: ['Официальный запуск', 'Привлечение пользователей'],
          deliverables: ['Запущенный продукт', 'База пользователей'],
          milestones: ['Первые продажи', 'Положительная динамика'],
        },
        {
          phase: 4,
          title: 'Оптимизация и рост',
          duration: '4-6 недель',
          objectives: ['Улучшить продукт', 'Масштабировать команду'],
          deliverables: ['Обновленный продукт', 'Расширенная команда'],
          milestones: ['Стабильный рост', 'Достижение целей'],
        },
      ],
      totalDuration: '16-23 недели',
      estimatedCompletion: completionDate.toISOString().split('T')[0],
    };
  }

  async generateDailyTasks(
    goalTitle: string,
    currentPhase: number,
    progress: number,
    streak: number,
    level: number,
  ): Promise<DailyTasksResult> {
    const baseXp = 10 + level * 2;
    const streakBonus = Math.min(streak * 2, 20);

    return {
      tasks: [
        {
          type: 'LEARNING',
          title: `Изучить материалы по теме: ${goalTitle}`,
          description: 'Прочитать статью или посмотреть видео по теме цели',
          xpReward: baseXp + streakBonus,
          estimatedTime: '30-45 мин',
          resources: ['YouTube', 'Medium', 'Книги'],
        },
        {
          type: 'ACTION',
          title: 'Выполнить практическое задание',
          description: 'Применить полученные знания на практике',
          xpReward: baseXp + streakBonus + 5,
          estimatedTime: '45-60 мин',
          resources: ['Практические задания', 'Проекты'],
        },
        {
          type: 'REFLECTION',
          title: 'Провести самоанализ',
          description: 'Оценить прогресс и скорректировать план',
          xpReward: baseXp + streakBonus - 2,
          estimatedTime: '15-20 мин',
          resources: ['Дневник', 'Медитация'],
        },
      ],
    };
  }

  async generateMotivation(userName: string, streak: number): Promise<string> {
    const messages = [
      `Отличная работа, ${userName}! Твой стрик ${streak} дней - это впечатляюще!`,
      `Ты на верном пути, ${userName}! Каждый день приближает тебя к цели.`,
      `Невероятно, ${userName}! ${streak} дней подряд - ты настоящий чемпион!`,
      `Продолжай в том же духе, ${userName}! Твоя дисциплина вдохновляет.`,
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  async generateWeeklyReport(userId: string): Promise<any> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        dailyTasks: {
          where: {
            completedAt: {
              gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            },
          },
        },
        goals: true,
      },
    });

    const completedTasks = user?.dailyTasks.filter(t => t.status === 'COMPLETED').length || 0;
    const totalTasks = user?.dailyTasks.length || 0;
    const activeGoals = user?.goals.filter(g => g.status === 'ACTIVE').length || 0;

    return {
      period: 'Неделя',
      completedTasks,
      totalTasks,
      completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
      activeGoals,
      xpEarned: completedTasks * 15,
      recommendations: [
        'Продолжайте выполнять ежедневные задачи',
        'Сфокусируйтесь на самой важной цели',
        'Не забывайте про рефлексию',
      ],
    };
  }
}
