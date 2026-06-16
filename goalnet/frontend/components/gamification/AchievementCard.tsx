import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Lock } from 'lucide-react';

interface AchievementCardProps {
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  earned?: boolean;
  earnedAt?: string;
}

export function AchievementCard({
  name,
  description,
  icon,
  xpReward,
  earned,
  earnedAt,
}: AchievementCardProps) {
  return (
    <Card className={earned ? 'border-green-200' : 'opacity-60'}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={`h-10 w-10 rounded-full flex items-center justify-center text-lg ${
            earned ? 'bg-green-100' : 'bg-muted'
          }`}>
            {earned ? icon : <Lock className="h-4 w-4 text-muted-foreground" />}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="font-medium">{name}</p>
              {earned && <CheckCircle2 className="h-4 w-4 text-green-500" />}
            </div>
            <p className="text-sm text-muted-foreground">{description}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                +{xpReward} XP
              </span>
              {earnedAt && (
                <span className="text-xs text-muted-foreground">
                  Получено: {new Date(earnedAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
