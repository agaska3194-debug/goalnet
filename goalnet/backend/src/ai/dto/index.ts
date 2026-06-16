import { IsString, IsOptional, IsEnum, IsInt, Min, Max } from 'class-validator';
import { GoalCategory } from '@prisma/client';

export class AnalyzeGoalDto {
  @IsString()
  goalText: string;

  @IsOptional()
  @IsEnum(GoalCategory)
  category?: GoalCategory;
}

export class GenerateRoadmapDto {
  @IsString()
  goalTitle: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(GoalCategory)
  category?: GoalCategory;
}

export class GenerateTasksDto {
  @IsString()
  goalTitle: string;

  @IsInt()
  @Min(1)
  currentPhase: number;

  @IsInt()
  @Min(0)
  @Max(100)
  progress: number;

  @IsInt()
  @Min(0)
  streak: number;

  @IsInt()
  @Min(1)
  level: number;
}
