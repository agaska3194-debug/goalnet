'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { RecentGoals } from '@/components/dashboard/RecentGoals';
import { DailyTasks } from '@/components/dashboard/DailyTasks';
import { ActivityChart } from '@/components/dashboard/ActivityChart';

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-7xl space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Дашборд</h1>
              <p className="text-muted-foreground">
                Отслеживай свой прогресс и достигай целей
              </p>
            </div>

            <StatsCards />

            <div className="grid gap-6 lg:grid-cols-2">
              <RecentGoals />
              <DailyTasks />
            </div>

            <ActivityChart />
          </div>
        </main>
      </div>
    </div>
  );
}
