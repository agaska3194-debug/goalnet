'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Target, Plus, ArrowRight } from 'lucide-react';

const mockGoals = [
  {
    id: '1',
    title: 'Открыть IT-бизнес',
    category: 'BUSINESS',
    progress: 35,
    status: 'ACTIVE',
  },
  {
    id: '2',
    title: 'Выучить React и Next.js',
    category: 'PROGRAMMING',
    progress: 60,
    status: 'ACTIVE',
  },
  {
    id: '3',
    title: 'Пробежать марафон',
    category: 'SPORT',
    progress: 15,
    status: 'ACTIVE',
  },
];

export function RecentGoals() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Мои цели</CardTitle>
        <Link href="/goals/new">
          <Button size="sm" variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            Новая цель
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockGoals.map((goal) => (
          <Link
            key={goal.id}
            href={`/goals/${goal.id}`}
            className="block rounded-lg border p-4 transition-colors hover:bg-accent"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <span className="font-medium">{goal.title}</span>
              </div>
              <span className="text-xs text-muted-foreground">{goal.category}</span>
            </div>
            <Progress value={goal.progress} className="h-2" />
            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>{goal.progress}% выполнено</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
