import { Controller, Post, Body, Get } from '@nestjs/common';
import { AIService } from './ai.service';

@Controller('api/v1/ai')
export class AIController {
  constructor(private readonly aiService: AIService) {}

  @Post('analyze-goal')
  async analyzeGoal(@Body('goal') goal: string) {
    const result = await this.aiService.analyzeGoal(goal);
    return { data: result };
  }

  @Post('daily-tasks')
  async generateDailyTasks(@Body('goal') goal: string) {
    const result = await this.aiService.generateDailyTasks(goal);
    return { data: result };
  }

  @Post('motivation')
  async getMotivation() {
    const result = await this.aiService.getMotivation();
    return { data: result };
  }

  @Post('roadmap')
  async createRoadmap(@Body('goal') goal: string, @Body('weeks') weeks: number) {
    const result = await this.aiService.createRoadmap(goal, weeks);
    return { data: result };
  }

  @Get('weekly-report')
  async weeklyReport() {
    // Временно заглушка, можно расширить
    const result = await this.aiService.weeklyReport(['Открыть IT-бизнес'], ['Составить план MVP']);
    return { data: result };
  }
}