'use client';

import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StreakCounterProps {
  streak: number;
  className?: string;
}

export function StreakCounter({ streak, className }: StreakCounterProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (streak > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [streak]);

  return (
    <div className={cn(
      'flex items-center gap-2 rounded-full px-3 py-1.5',
      streak > 0 ? 'bg-orange-100 text-orange-700' : 'bg-muted text-muted-foreground',
      className
    )}>
      <Flame className={cn(
        'h-4 w-4',
        isAnimating && 'animate-bounce',
        streak >= 7 ? 'text-red-500' : streak >= 3 ? 'text-orange-500' : 'text-yellow-500'
      )} />
      <span className="text-sm font-medium">
        {streak > 0 ? `${streak} дней` : 'Нет стрика'}
      </span>
    </div>
  );
}
