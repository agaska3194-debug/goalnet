'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Target, Plus, Clock, CheckCircle2, PauseCircle } from 'lucide-react';
import Link from 'next/link';

const goals = [
  {
    id: '1',
    title: 'Открыть IT-бизнес',
    description: 'Создать собственную IT-компанию с фокусом на AI-решения',
    category: 'BUSINESS',
    status: 'ACTIVE',
    progress: 35,
    estimatedWeeks: 24,
    steps: 8,
    completedSteps: 3,
  },
  {
    id: '2',
    title: 'Выучить React и Next.js',
    description: 'Освоить современный фронтенд-стек для разработки веб-приложений',
    category: 'PROGRAMMING',
    status: 'ACTIVE',
    progress: 60,
    estimatedWeeks: 12,
    steps: 6,
    completedSteps: 4,
  },
  {
    id: '3',
    title: 'Пробежать марафон',
    description: 'Подготовиться и пробежать полный марафон 42.195 км',
    category: 'SPORT',
    status: 'ACTIVE',
    progress: 15,
    estimatedWeeks: 20,
    steps: 10,
    completedSteps: 1,
  },
];

const statusConfig = {
  ACTIVE: { icon: Target, color: 'text-green-500', bg: 'bg-green-50', label: 'Активна' },
  PAUSED: { icon: PauseCircle, color: 'text-yellow-500', bg: 'bg-yellow-50', label: 'Приостановлена' },
  COMPLETED: { icon: CheckCircle2, color: 'text-blue-500', bg: 'bg-blue-50', label: 'Завершена' },
};

export default function GoalsPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) return null;

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Мои цели</h1>
                <p className="text-muted-foreground">Управляйте своими целями и отслеживайте прогресс</p>
              </div>
              <Link href="/goals/new">
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Новая цель
                </Button>
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {goals.map((goal) => {
                const StatusIcon = statusConfig[goal.status as keyof typeof statusConfig].icon;
                return (
                  <Link key={goal.id} href={`/goals/${goal.id}`}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusConfig[goal.status as keyof typeof statusConfig].bg} ${statusConfig[goal.status as keyof typeof statusConfig].color}`}>
                            {statusConfig[goal.status as keyof typeof statusConfig].label}
                          </span>
                          <span className="text-xs text-muted-foreground">{goal.category}</span>
                        </div>
                        <CardTitle className="text-lg">{goal.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground line-clamp-2">{goal.description}</p>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Прогресс</span>
                            <span className="font-medium">{goal.progress}%</span>
                          </div>
                          <Progress value={goal.progress} className="h-2" />
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{goal.estimatedWeeks} недель</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            <span>{goal.completedSteps}/{goal.steps} шагов</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
