import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Создаем достижения
  const achievements = [
    {
      name: 'Первые шаги',
      description: 'Создайте первую цель',
      icon: '🎯',
      xpReward: 50,
      condition: { type: 'goals_created', value: 1 },
      category: 'goals',
    },
    {
      name: 'Марафонец',
      description: 'Выполните задачи 7 дней подряд',
      icon: '🔥',
      xpReward: 100,
      condition: { type: 'streak', value: 7 },
      category: 'streak',
    },
    {
      name: 'Мастер выполнения',
      description: 'Выполните 50 задач',
      icon: '✅',
      xpReward: 200,
      condition: { type: 'tasks_completed', value: 50 },
      category: 'tasks',
    },
    {
      name: 'Уровень 10',
      description: 'Достигните 10 уровня',
      icon: '⭐',
      xpReward: 500,
      condition: { type: 'level', value: 10 },
      category: 'level',
    },
    {
      name: 'Социальный бабочка',
      description: 'Присоединитесь к 3 группам',
      icon: '👥',
      xpReward: 75,
      condition: { type: 'groups_joined', value: 3 },
      category: 'social',
    },
  ];

  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { name: achievement.name },
      update: {},
      create: achievement,
    });
  }

  // Создаем тестового пользователя
  const hashedPassword = await bcrypt.hash('TestPassword123!', 12);

  const testUser = await prisma.user.upsert({
    where: { email: 'test@goalnet.app' },
    update: {},
    create: {
      email: 'test@goalnet.app',
      username: 'testuser',
      password: hashedPassword,
      role: 'USER',
      profile: {
        create: {
          bio: 'Тестовый пользователь GOALNET',
          interests: ['programming', 'business'],
          currentGoal: 'Открыть IT-бизнес',
        },
      },
      leaderboard: {
        create: {},
      },
    },
  });

  console.log('✅ Seed выполнен успешно');
  console.log('📧 Тестовый пользователь: test@goalnet.app / TestPassword123!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
