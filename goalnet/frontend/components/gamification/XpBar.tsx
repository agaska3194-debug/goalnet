'use client';

import { Progress } from '@/components/ui/progress';
import { Zap } from 'lucide-react';

interface XpBarProps {
  currentXp: number;
  level: number;
}

export function XpBar({ currentXp, level }: XpBarProps) {
  // Формула: XP для следующего уровня = level * 100
  const xpForNextLevel = level * 100;
  const progress = Math.min((currentXp / xpForNextLevel) * 100, 100);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-yellow-500" />
          <span className="font-medium">Уровень {level}</span>
        </div>
        <span className="text-muted-foreground">
          {currentXp} / {xpForNextLevel} XP
        </span>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
}
