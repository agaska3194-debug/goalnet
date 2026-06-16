import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';

interface LevelBadgeProps {
  level: number;
  className?: string;
}

const levelColors: Record<number, string> = {
  1: 'bg-gray-100 text-gray-700',
  2: 'bg-green-100 text-green-700',
  3: 'bg-blue-100 text-blue-700',
  4: 'bg-purple-100 text-purple-700',
  5: 'bg-orange-100 text-orange-700',
};

export function LevelBadge({ level, className }: LevelBadgeProps) {
  const colorClass = levelColors[Math.min(level, 5)] || levelColors[5];

  return (
    <div className={cn(
      'inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium',
      colorClass,
      className
    )}>
      <Star className="h-3 w-3" />
      LVL {level}
    </div>
  );
}
