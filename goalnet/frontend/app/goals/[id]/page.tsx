'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, CheckCircle2, Circle, Clock, Target, Sparkles, Play, Pause } from 'lucide-react';
import Link from 'next/link';

const goalData = {
  id: '1',
  title: 'Открыть IT-бизнес',
  description: 'Создать собственную IT-компанию с фокусом на AI-решения для бизнеса',
  category: 'BUSINESS',
  status: 'ACTIVE',
  progress: 35,
  estimatedWeeks: 24,
  startDate: '2026-01-15',
  steps: [
    { id: '1', title: 'Изучить рынок и конкурентов', description: 'Провести анализ рынка AI-решений', order: 1, status: 'COMPLETED', completedAt: '2026-02-01' },
    { id: '2', title: 'Определить нишу', description: 'Выбрать специфическую нишу для продукта', order: 2, status: 'COMPLETED', completedAt: '2026-02-15' },
    { id: '3', title: 'Создать бизнес-план', description: 'Разработать детальный бизнес-план', order: 3, status: 'COMPLETED', completedAt: '2026-03-01' },
    { id: '4', title: 'Разработать MVP', description: 'Создать минимально жизнеспособный продукт', order: 4, status: 'ACTIVE', completedAt: null },
    { id: '5', title: 'Найти первых клиентов', description: 'Провести первые продажи', order: 5, status: 'ACTIVE', completedAt: null },
    { id: '6', title: 'Привлечь инвестиции', description: 'Подготовить pitch deck и найти инвесторов', order: 6, status: 'ACTIVE', completedAt: null },
    { id: '7', title: 'Масштабировать команду', description: 'Нанять ключевых сотрудников', order: 7, status: 'ACTIVE', completedAt: null },
    { id: '8', title: 'Выход на рынок', description: 'Официальный запуск продукта', order: 8, status: 'ACTIVE', completedAt: null },
  ],
  roadmap: {
    phases: [
      { phase: 1, title: 'Исследование', duration: '4 недели', objectives: ['Анализ рынка', 'Определение ниши'], completed: true },
      { phase: 2, title: 'Планирование', duration: '4 недели', objectives: ['Бизнес-план', 'Финансовая модель'], completed: true },
      { phase: 3, title: 'Разработка', duration: '8 недель', objectives: ['MVP', 'Тестирование'], completed: false },
      { phase: 4, title: 'Запуск', duration: '8 недель', objectives: ['Первые клиенты', 'Инвестиции'], completed: false },
    ],
  },
};

export default function GoalDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('steps');

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-5xl space-y-6">
            <div>
              <Link href="/goals" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
                <ArrowLeft className="h-4 w-4" />
                Назад к целям
              </Link>
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">{goalData.title}</h1>
                  <p className="text-muted-foreground mt-1">{goalData.description}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Pause className="h-4 w-4" />
                    Приостановить
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Sparkles className="h-4 w-4" />
                    AI Коуч
                  </Button>
                </div>
              </div>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-primary" />
                      <span className="font-medium">{goalData.category}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{goalData.estimatedWeeks} недель</span>
                    </div>
                  </div>
                  <span className="text-2xl font-bold">{goalData.progress}%</span>
                </div>
                <Progress value={goalData.progress} className="h-3" />
                <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                  <span>{goalData.steps.filter(s => s.status === 'COMPLETED').length} из {goalData.steps.length} шагов</span>
                  <span>Начало: {goalData.startDate}</span>
                </div>
              </CardContent>
            </Card>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="steps">Шаги</TabsTrigger>
                <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
                <TabsTrigger value="tasks">Задачи</TabsTrigger>
              </TabsList>

              <TabsContent value="steps" className="space-y-4">
                {goalData.steps.map((step, index) => (
                  <Card key={step.id} className={step.status === 'COMPLETED' ? 'border-green-200 bg-green-50/50' : ''}>
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="flex-shrink-0">
                        {step.status === 'COMPLETED' ? (
                          <CheckCircle2 className="h-6 w-6 text-green-500" />
                        ) : (
                          <Circle className="h-6 w-6 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Шаг {index + 1}</span>
                          {step.status === 'COMPLETED' && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Выполнено</span>
                          )}
                        </div>
                        <p className="font-medium">{step.title}</p>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                      {step.status !== 'COMPLETED' && (
                        <Button size="sm" variant="outline">
                          <CheckCircle2 className="h-4 w-4 mr-1" />
                          Выполнить
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="roadmap">
                <Card>
                  <CardHeader>
                    <CardTitle>AI Roadmap</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {goalData.roadmap.phases.map((phase) => (
                      <div key={phase.phase} className="relative pl-8 pb-6 border-l-2 last:pb-0 last:border-l-0">
                        <div className={`absolute left-[-9px] top-0 h-4 w-4 rounded-full border-2 ${phase.completed ? 'bg-green-500 border-green-500' : 'bg-background border-primary'}`} />
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">Фаза {phase.phase}: {phase.title}</span>
                            <span className="text-xs text-muted-foreground">{phase.duration}</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {phase.objectives.map((obj, i) => (
                              <span key={i} className={`text-xs px-2 py-1 rounded-full ${phase.completed ? 'bg-green-100 text-green-700' : 'bg-muted'}`}>
                                {obj}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tasks">
                <Card>
                  <CardContent className="p-6 text-center text-muted-foreground">
                    <p>Задачи для этой цели будут здесь</p>
                    <Button className="mt-4" variant="outline">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Сгенерировать задачи
                    </Button>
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
