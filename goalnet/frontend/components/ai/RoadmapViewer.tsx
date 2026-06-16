'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Circle, Clock, Flag } from 'lucide-react';

interface RoadmapPhase {
  phase: number;
  title: string;
  duration: string;
  objectives: string[];
  deliverables: string[];
  milestones: string[];
  completed?: boolean;
}

interface RoadmapViewerProps {
  phases: RoadmapPhase[];
  totalDuration: string;
  estimatedCompletion: string;
}

export function RoadmapViewer({ phases, totalDuration, estimatedCompletion }: RoadmapViewerProps) {
  const completedPhases = phases.filter(p => p.completed).length;
  const progress = (completedPhases / phases.length) * 100;

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Общая длительность</p>
              <p className="font-semibold">{totalDuration}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Планируемое завершение</p>
              <p className="font-semibold">{estimatedCompletion}</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Прогресс roadmap</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

        {phases.map((phase, index) => (
          <div key={phase.phase} className="relative pl-12 pb-8 last:pb-0">
            <div className={`absolute left-0 top-0 h-8 w-8 rounded-full border-2 flex items-center justify-center ${
              phase.completed 
                ? 'bg-green-500 border-green-500 text-white' 
                : 'bg-background border-primary'
            }`}>
              {phase.completed ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <Flag className="h-4 w-4 text-primary" />
              )}
            </div>

            <Card className={phase.completed ? 'border-green-200' : ''}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">
                    Фаза {phase.phase}: {phase.title}
                  </CardTitle>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {phase.duration}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Цели:</p>
                  <div className="flex flex-wrap gap-2">
                    {phase.objectives.map((obj, i) => (
                      <span key={i} className={`text-xs px-2 py-1 rounded-full ${
                        phase.completed ? 'bg-green-100 text-green-700' : 'bg-muted'
                      }`}>
                        {obj}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Результаты:</p>
                  <ul className="space-y-1">
                    {phase.deliverables.map((del, i) => (
                      <li key={i} className="text-sm flex items-center gap-2">
                        {phase.completed ? (
                          <CheckCircle2 className="h-3 w-3 text-green-500" />
                        ) : (
                          <Circle className="h-3 w-3 text-muted-foreground" />
                        )}
                        {del}
                      </li>
                    ))}
                  </ul>
                </div>

                {phase.milestones.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Ключевые точки:</p>
                    <div className="flex flex-wrap gap-2">
                      {phase.milestones.map((milestone, i) => (
                        <span key={i} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                          {milestone}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
