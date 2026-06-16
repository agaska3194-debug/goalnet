import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { UpdateProfileDto, SearchUsersDto } from './dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
        isPremium: true,
        createdAt: true,
        profile: true,
        leaderboard: true,
        _count: {
          select: {
            goals: true,
            dailyTasks: true,
            achievements: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    return user;
  }

  async findByUsername(username: string) {
    return this.prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        profile: {
          select: {
            avatar: true,
            bio: true,
            level: true,
            xp: true,
            streak: true,
          },
        },
        leaderboard: {
          select: {
            totalXp: true,
            rank: true,
          },
        },
      },
    });
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    if (dto.username && dto.username !== user.username) {
      const existing = await this.prisma.user.findUnique({
        where: { username: dto.username },
      });
      if (existing) {
        throw new ConflictException('Имя пользователя уже занято');
      }
    }

    const { bio, age, city, interests, currentGoal, avatar, username } = dto;

    return this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(username && { username }),
        profile: {
          upsert: {
            create: { bio, age, city, interests, currentGoal, avatar },
            update: { bio, age, city, interests, currentGoal, avatar },
          },
        },
      },
      select: {
        id: true,
        email: true,
        username: true,
        profile: true,
      },
    });
  }

  async getStats(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        _count: {
          select: {
            goals: true,
            dailyTasks: true,
            achievements: true,
            groupMemberships: true,
          },
        },
        profile: {
          select: {
            totalTasksCompleted: true,
            goalsCompleted: true,
            streak: true,
            level: true,
            xp: true,
          },
        },
        leaderboard: {
          select: {
            totalXp: true,
            rank: true,
            weekXp: true,
            monthXp: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    return {
      goals: user._count.goals,
      tasksCompleted: user.profile?.totalTasksCompleted || 0,
      goalsCompleted: user.profile?.goalsCompleted || 0,
      achievements: user._count.achievements,
      groups: user._count.groupMemberships,
      streak: user.profile?.streak || 0,
      level: user.profile?.level || 1,
      xp: user.profile?.xp || 0,
      totalXp: user.leaderboard?.totalXp || 0,
      rank: user.leaderboard?.rank || null,
      weekXp: user.leaderboard?.weekXp || 0,
      monthXp: user.leaderboard?.monthXp || 0,
    };
  }

  async search(query: SearchUsersDto) {
    const { q, limit = 10, offset = 0 } = query;

    return this.prisma.user.findMany({
      where: {
        OR: [
          { username: { contains: q, mode: 'insensitive' } },
          { email: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        username: true,
        profile: {
          select: {
            avatar: true,
            level: true,
          },
        },
      },
      take: limit,
      skip: offset,
    });
  }
}
