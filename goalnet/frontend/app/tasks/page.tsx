'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Zap, Brain, CheckCircle2, Sparkles, Calendar } from 'lucide-react';

const todayTasks = [
  { id: '1', title: 'Прочитать главу о бизнес-моделях', type: 'LEARNING', completed: false, xp: 15, goal: 'Открыть IT-бизнес' },
  { id: '2', title: 'Составить план MVP', type: 'ACTION', completed: true, xp: 20, goal: 'Открыть IT-бизнес' },
  { id: '3', title: 'Оценить прогресс за неделю', type: 'REFLECTION', completed: false, xp: 10, goal: 'Открыть IT-бизнес' },
];

const upcomingTasks = [
  { id: '4', title: 'Изучить React Hooks', type: 'LEARNING', completed: false, xp: 15, goal: 'Выучить React', dueDate: 'Завтра' },
  { id: '5', title: 'Пробежать 5 км', type: 'ACTION', completed: false, xp: 25, goal: 'Марафон', dueDate: 'Завтра' },
];

const typeIcons = {
  LEARNING: BookOpen,
  ACTION: Zap,
  REFLECTION: Brain,
};

const typeColors = {
  LEARNING: 'text-blue-500 bg-blue-50',
  ACTION: 'text-green-500 bg-green-50',
  REFLECTION: 'text-purple-500 bg-purple-50',
};

const typeLabels = {
  LEARNING: 'Обучение',
  ACTION: 'Действие',
  REFLECTION: 'Рефлексия',
};

export default function TasksPage() {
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
          <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Задачи</h1>
                <p className="text-muted-foreground">Управляйте ежедневными задачами и отслеживайте прогресс</p>
              </div>
              <Button className="gap-2">
                <Sparkles className="h-4 w-4" />
                Сгенерировать задачи
              </Button>
            </div>

            <Tabs defaultValue="today">
              <TabsList>
                <TabsTrigger value="today" className="gap-2">
                  <Calendar className="h-4 w-4" />
                  Сегодня
                </TabsTrigger>
                <TabsTrigger value="upcoming">Предстоящие</TabsTrigger>
                <TabsTrigger value="history">История</TabsTrigger>
              </TabsList>

              <TabsContent value="today" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Задачи на сегодня</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {todayTasks.map((task) => {
                      const Icon = typeIcons[task.type];
                      return (
                        <div
                          key={task.id}
                          className={`flex items-center gap-4 rounded-lg border p-4 transition-colors ${
                            task.completed ? 'opacity-50 bg-muted' : 'hover:bg-accent'
                          }`}
                        >
                          <Checkbox checked={task.completed} />
                          <div className={`rounded-full p-2 ${typeColors[task.type]}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <p className={`font-medium ${task.completed ? 'line-through' : ''}`}>
                              {task.title}
                            </p>
                            <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                              <span>{typeLabels[task.type]}</span>
                              <span>•</span>
                              <span>{task.goal}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-primary">+{task.xp} XP</span>
                            {task.completed && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                <div className="grid grid-cols-3 gap-4">
                  <Card className="bg-blue-50">
                    <CardContent className="p-4 text-center">
                      <BookOpen className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <p className="font-medium">Обучение</p>
                      <p className="text-sm text-muted-foreground">1 из 1 выполнено</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-green-50">
                    <CardContent className="p-4 text-center">
                      <Zap className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <p className="font-medium">Действие</p>
                      <p className="text-sm text-muted-foreground">1 из 1 выполнено</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-purple-50">
                    <CardContent className="p-4 text-center">
                      <Brain className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                      <p className="font-medium">Рефлексия</p>
                      <p className="text-sm text-muted-foreground">0 из 1 выполнено</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="upcoming" className="space-y-4">
                {upcomingTasks.map((task) => {
                  const Icon = typeIcons[task.type];
                  return (
                    <Card key={task.id}>
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className={`rounded-full p-2 ${typeColors[task.type]}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{task.title}</p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <span>{typeLabels[task.type]}</span>
                            <span>•</span>
                            <span>{task.goal}</span>
                            <span>•</span>
                            <span>{task.dueDate}</span>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-primary">+{task.xp} XP</span>
                      </CardContent>
                    </Card>
                  );
                })}
              </TabsContent>

              <TabsContent value="history">
                <Card>
                  <CardContent className="p-6 text-center text-muted-foreground">
                    <p>История выполненных задач будет здесь</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
