'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { BookOpen, Zap, Brain, CheckCircle2 } from 'lucide-react';

const tasks = [
  {
    id: '1',
    title: 'Прочитать главу о бизнес-моделях',
    type: 'LEARNING',
    completed: false,
    xp: 15,
  },
  {
    id: '2',
    title: 'Составить план MVP',
    type: 'ACTION',
    completed: true,
    xp: 20,
  },
  {
    id: '3',
    title: 'Оценить прогресс за неделю',
    type: 'REFLECTION',
    completed: false,
    xp: 10,
  },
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

export function DailyTasks() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Задачи на сегодня</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {tasks.map((task) => {
          const Icon = typeIcons[task.type];
          return (
            <div
              key={task.id}
              className={`flex items-center gap-3 rounded-lg border p-3 ${
                task.completed ? 'opacity-50' : ''
              }`}
            >
              <Checkbox checked={task.completed} />
              <div className={`rounded-full p-1.5 ${typeColors[task.type]}`}>
                <Icon className="h-3 w-3" />
              </div>
              <div className="flex-1">
                <p className={`text-sm ${task.completed ? 'line-through' : ''}`}>
                  {task.title}
                </p>
                <p className="text-xs text-muted-foreground">+{task.xp} XP</p>
              </div>
              {task.completed && <CheckCircle2 className="h-4 w-4 text-green-500" />}
            </div>
          );
        })}
        <Button variant="outline" className="w-full" size="sm">
          Сгенерировать новые задачи
        </Button>
      </CardContent>
    </Card>
  );
}
