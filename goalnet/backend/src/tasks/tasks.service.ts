import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { CreateTaskDto, UpdateTaskDto } from './dto';
import { TaskStatus } from '@prisma/client';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string, status?: TaskStatus) {
    return this.prisma.dailyTask.findMany({
      where: {
        userId,
        ...(status && { status }),
      },
      include: {
        goal: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: { dueDate: 'desc' },
    });
  }

  async findToday(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return this.prisma.dailyTask.findMany({
      where: {
        userId,
        dueDate: {
          gte: today,
          lt: tomorrow,
        },
      },
      include: {
        goal: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async create(userId: string, dto: CreateTaskDto) {
    const task = await this.prisma.dailyTask.create({
      data: {
        ...dto,
        userId,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : new Date(),
      },
      include: {
        goal: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    return task;
  }

  async complete(userId: string, taskId: string) {
    const task = await this.prisma.dailyTask.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('Нет доступа к этой задаче');
    }

    const updated = await this.prisma.dailyTask.update({
      where: { id: taskId },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
      },
    });

    // Обновляем XP и статистику
    await this.prisma.profile.update({
      where: { userId },
      data: {
        xp: { increment: task.xpReward },
        totalTasksCompleted: { increment: 1 },
      },
    });

    // Обновляем лидерборд
    await this.prisma.leaderboard.update({
      where: { userId },
      data: {
        totalXp: { increment: task.xpReward },
        weekXp: { increment: task.xpReward },
        monthXp: { increment: task.xpReward },
      },
    });

    return updated;
  }

  async skip(userId: string, taskId: string) {
    const task = await this.prisma.dailyTask.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('Нет доступа к этой задаче');
    }

    return this.prisma.dailyTask.update({
      where: { id: taskId },
      data: { status: 'SKIPPED' },
    });
  }

  async update(userId: string, taskId: string, dto: UpdateTaskDto) {
    const task = await this.prisma.dailyTask.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('Нет доступа к этой задаче');
    }

    return this.prisma.dailyTask.update({
      where: { id: taskId },
      data: dto,
    });
  }

  async getHistory(userId: string, limit = 50, offset = 0) {
    return this.prisma.dailyTask.findMany({
      where: {
        userId,
        status: { in: ['COMPLETED', 'SKIPPED'] },
      },
      orderBy: { completedAt: 'desc' },
      take: limit,
      skip: offset,
    });
  }
}
