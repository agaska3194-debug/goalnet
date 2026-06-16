'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { AchievementCard } from '@/components/gamification/AchievementCard';
import { XpBar } from '@/components/gamification/XpBar';
import { LevelBadge } from '@/components/gamification/LevelBadge';
import { StreakCounter } from '@/components/gamification/StreakCounter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Target, Zap } from 'lucide-react';

const achievements = [
  { name: 'Первые шаги', description: 'Создайте первую цель', icon: '🎯', xpReward: 50, earned: true, earnedAt: '2026-01-15' },
  { name: 'Марафонец', description: 'Выполните задачи 7 дней подряд', icon: '🔥', xpReward: 100, earned: true, earnedAt: '2026-01-22' },
  { name: 'Мастер выполнения', description: 'Выполните 50 задач', icon: '✅', xpReward: 200, earned: false },
  { name: 'Уровень 10', description: 'Достигните 10 уровня', icon: '⭐', xpReward: 500, earned: false },
  { name: 'Социальный бабочка', description: 'Присоединитесь к 3 группам', icon: '👥', xpReward: 75, earned: false },
  { name: 'AI Эксперт', description: 'Используйте AI-анализ 10 раз', icon: '🤖', xpReward: 150, earned: false },
];

export default function AchievementsPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) return null;

  const earnedCount = achievements.filter(a => a.earned).length;
  const totalXp = achievements.filter(a => a.earned).reduce((sum, a) => sum + a.xpReward, 0);

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-4xl space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Достижения</h1>
              <p className="text-muted-foreground">Отслеживайте свой прогресс и получайте награды</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                      <Trophy className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Получено</p>
                      <p className="text-2xl font-bold">{earnedCount} / {achievements.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Zap className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">XP за достижения</p>
                      <p className="text-2xl font-bold">{totalXp}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <Target className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Прогресс</p>
                      <p className="text-2xl font-bold">{Math.round((earnedCount / achievements.length) * 100)}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Ваш прогресс</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <XpBar currentXp={1250} level={5} />
                <div className="flex items-center gap-4">
                  <LevelBadge level={5} />
                  <StreakCounter streak={7} />
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              {achievements.map((achievement) => (
                <AchievementCard key={achievement.name} {...achievement} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
