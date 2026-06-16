'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Target, AlertTriangle, BookOpen, ArrowRight, Loader2 } from 'lucide-react';
import apiClient from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

const categories = [
  { value: 'BUSINESS', label: 'Бизнес' },
  { value: 'PROGRAMMING', label: 'Программирование' },
  { value: 'SPORT', label: 'Спорт' },
  { value: 'SELF_DEVELOPMENT', label: 'Саморазвитие' },
  { value: 'FINANCE', label: 'Финансы' },
  { value: 'HEALTH', label: 'Здоровье' },
  { value: 'EDUCATION', label: 'Образование' },
  { value: 'CAREER', label: 'Карьера' },
  { value: 'OTHER', label: 'Другое' },
];

export function GoalAnalyzer() {
  const { toast } = useToast();
  const [goalText, setGoalText] = useState('');
  const [category, setCategory] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!goalText.trim()) {
      toast({
        title: 'Ошибка',
        description: 'Введите текст цели',
        variant: 'destructive',
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await apiClient.post('/ai/analyze-goal', {
        goalText,
        category: category || undefined,
      });
      setAnalysis(response.data.data);
    } catch (error) {
      toast({
        title: 'Ошибка',
        description: 'Не удалось проанализировать цель',
        variant: 'destructive',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Анализ цели
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Опишите вашу цель</label>
            <Textarea
              placeholder="Например: Хочу открыть IT-компанию за 6 месяцев..."
              value={goalText}
              onChange={(e) => setGoalText(e.target.value)}
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Категория (опционально)</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Выберите категорию" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button 
            onClick={handleAnalyze} 
            disabled={isAnalyzing || !goalText.trim()}
            className="w-full gap-2"
          >
            {isAnalyzing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {isAnalyzing ? 'Анализирую...' : 'Проанализировать цель'}
          </Button>
        </CardContent>
      </Card>

      {analysis && (
        <div className="space-y-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{analysis.mainGoal}</h3>
                  <p className="text-sm text-muted-foreground">Категория: {analysis.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Ясность цели</p>
                  <p className="text-2xl font-bold">{analysis.clarity}/10</p>
                </div>
              </div>
              <Progress value={analysis.clarity * 10} className="h-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="h-4 w-4" />
                Подцели
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {analysis.subGoals?.map((subGoal: any, index: number) => (
                <div key={index} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium">{subGoal.title}</p>
                    <span className="text-xs text-muted-foreground">~{subGoal.estimatedWeeks} недель</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{subGoal.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  Вызовы
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis.challenges?.map((challenge: string, index: number) => (
                    <li key={index} className="text-sm flex items-start gap-2">
                      <span className="text-yellow-500 mt-0.5">•</span>
                      {challenge}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <BookOpen className="h-4 w-4 text-blue-500" />
                  Ресурсы
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis.resources?.map((resource: string, index: number) => (
                    <li key={index} className="text-sm flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">•</span>
                      {resource}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <ArrowRight className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Рекомендуемый первый шаг:</p>
                  <p className="text-sm text-muted-foreground">{analysis.suggestedFirstStep}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
