import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Target, Zap, Users, Trophy, Brain, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold">GOALNET</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost">Войти</Button>
          </Link>
          <Link href="/register">
            <Button>Начать</Button>
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Достигай целей с{' '}
            <span className="text-primary">AI-коучем</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Платформа, которая помогает ставить цели, создавать планы и достигать результатов 
            с помощью искусственного интеллекта и геймификации
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="gap-2">
                Начать бесплатно <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Уже есть аккаунт
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={Brain}
              title="AI Анализ"
              description="ИИ анализирует ваши цели и создает персонализированные дорожные карты"
            />
            <FeatureCard
              icon={Zap}
              title="Ежедневные задачи"
              description="3 задачи каждый день: обучение, действие, рефлексия"
            />
            <FeatureCard
              icon={Users}
              title="Сообщества"
              description="Присоединяйтесь к группам единомышленников по интересам"
            />
            <FeatureCard
              icon={Trophy}
              title="Геймификация"
              description="XP, уровни, достижения и лидерборды для мотивации"
            />
          </div>
        </section>

        {/* Stats */}
        <section className="bg-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold">10,000+</div>
                <div className="text-primary-foreground/80">Активных пользователей</div>
              </div>
              <div>
                <div className="text-4xl font-bold">50,000+</div>
                <div className="text-primary-foreground/80">Достигнутых целей</div>
              </div>
              <div>
                <div className="text-4xl font-bold">95%</div>
                <div className="text-primary-foreground/80">Успешных завершений</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          © 2026 GOALNET. Все права защищены.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <div className="rounded-lg border bg-card p-6 hover:shadow-lg transition-shadow">
      <div className="mb-4 rounded-full bg-primary/10 p-3 w-fit">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
