import { Controller, Post, Body, UseGuards, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AIService } from './ai.service';
import { JwtAuthGuard } from '@auth/guards/jwt-auth.guard';
import { CurrentUser } from '@common/decorators/current-user.decorator';
import { AnalyzeGoalDto, GenerateRoadmapDto, GenerateTasksDto } from './dto';

@ApiTags('AI')
@Controller('api/v1/ai')
export class AIController {
  constructor(private readonly aiService: AIService) {}

  @Post('analyze-goal')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Анализ цели с помощью AI' })
  @ApiResponse({ status: 200, description: 'Анализ выполнен' })
  async analyzeGoal(@Body() dto: AnalyzeGoalDto) {
    return this.aiService.analyzeGoal(dto.goalText, dto.category);
  }

  @Post('roadmap')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Генерация roadmap' })
  async generateRoadmap(@Body() dto: GenerateRoadmapDto) {
    return this.aiService.generateRoadmap(dto.goalTitle, dto.description, dto.category);
  }

  @Post('daily-tasks')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Генерация ежедневных задач' })
  async generateDailyTasks(
    @CurrentUser('sub') userId: string,
    @Body() dto: GenerateTasksDto,
  ) {
    return this.aiService.generateDailyTasks(
      dto.goalTitle,
      dto.currentPhase,
      dto.progress,
      dto.streak,
      dto.level,
    );
  }

  @Post('motivation')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Получить мотивацию' })
  async getMotivation(
    @CurrentUser('sub') userId: string,
    @CurrentUser('username') username: string,
  ) {
    // Получаем стрик из профиля
    const user = await this.aiService['prisma'].user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });
    const streak = user?.profile?.streak || 0;
    return { message: await this.aiService.generateMotivation(username, streak) };
  }

  @Get('weekly-report')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Еженедельный отчет' })
  async getWeeklyReport(@CurrentUser('sub') userId: string) {
    return this.aiService.generateWeeklyReport(userId);
  }
}
