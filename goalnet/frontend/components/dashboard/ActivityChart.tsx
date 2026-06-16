'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: 'Пн', tasks: 3, xp: 45 },
  { name: 'Вт', tasks: 5, xp: 75 },
  { name: 'Ср', tasks: 2, xp: 30 },
  { name: 'Чт', tasks: 4, xp: 60 },
  { name: 'Пт', tasks: 6, xp: 90 },
  { name: 'Сб', tasks: 3, xp: 45 },
  { name: 'Вс', tasks: 1, xp: 15 },
];

export function ActivityChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Активность за неделю</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="tasks" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
