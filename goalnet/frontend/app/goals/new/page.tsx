'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';
import Link from 'next/link';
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

export default function NewGoalPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    estimatedWeeks: '',
  });
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!formData.title) return;
    setIsAnalyzing(true);

    // Имитация AI-анализа (в реальном приложении - запрос к API)
    setTimeout(() => {
      setAiAnalysis({
        mainGoal: formData.title,
        category: formData.category,
        clarity: 8,
        subGoals: [
          { title: 'Изучить рынок', description: 'Провести анализ конкурентов и целевой аудитории', estimatedWeeks: 2 },
          { title: 'Создать MVP', description: 'Разработать минимально жизнеспособный продукт', estimatedWeeks: 4 },
          { title: 'Найти первых клиентов', description: 'Провести первые продажи и получить обратную связь', estimatedWeeks: 3 },
        ],
        challenges: ['Не хватает опыта в продажах', 'Ограниченный бюджет'],
        resources: ['Онлайн-курсы по бизнесу', 'Менторство'],
        suggestedFirstStep: 'Начать с изучения рынка и определения ниши',
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await apiClient.post('/goals', {
        ...formData,
        estimatedWeeks: formData.estimatedWeeks ? parseInt(formData.estimatedWeeks) : undefined,
      });

      toast({
        title: 'Цель создана!',
        description: 'Ваша новая цель успешно добавлена',
      });

      router.push('/goals');
    } catch (err: any) {
      toast({
        title: 'Ошибка',
        description: err.response?.data?.message || 'Не удалось создать цель',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6">
              <Link href="/goals" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
                <ArrowLeft className="h-4 w-4" />
                Назад к целям
              </Link>
              <h1 className="text-3xl font-bold tracking-tight">Новая цель</h1>
              <p className="text-muted-foreground">Опишите свою цель и получите AI-анализ</p>
            </div>

            <Card>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Название цели</Label>
                    <Input
                      id="title"
                      placeholder="Например: Открыть IT-бизнес"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Описание</Label>
                    <Textarea
                      id="description"
                      placeholder="Подробно опишите, что хотите достичь..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Категория</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => setFormData({ ...formData, category: value })}
                      >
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

                    <div className="space-y-2">
                      <Label htmlFor="estimatedWeeks">Срок (недель)</Label>
                      <Input
                        id="estimatedWeeks"
                        type="number"
                        placeholder="24"
                        value={formData.estimatedWeeks}
                        onChange={(e) => setFormData({ ...formData, estimatedWeeks: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAnalyze}
                      disabled={!formData.title || isAnalyzing}
                      className="gap-2"
                    >
                      {isAnalyzing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                      AI Анализ
                    </Button>
                    <Button type="submit" disabled={isLoading} className="flex-1">
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        'Создать цель'
                      )}
                    </Button>
                  </div>
                </form>

                {aiAnalysis && (
                  <div className="mt-6 rounded-lg border bg-muted p-4 space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">AI Анализ цели</h3>
                    </div>
                    <div className="space-y-2">
                      <p><strong>Ясность:</strong> {aiAnalysis.clarity}/10</p>
                      <p><strong>Первый шаг:</strong> {aiAnalysis.suggestedFirstStep}</p>
                    </div>
                    <div>
                      <p className="font-medium mb-2">Подцели:</p>
                      <div className="space-y-2">
                        {aiAnalysis.subGoals.map((sub: any, i: number) => (
                          <div key={i} className="rounded bg-background p-2 text-sm">
                            <p className="font-medium">{sub.title}</p>
                            <p className="text-muted-foreground">{sub.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">~{sub.estimatedWeeks} недель</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
