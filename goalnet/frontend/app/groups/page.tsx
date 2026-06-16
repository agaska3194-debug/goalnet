'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Plus, Lock, Globe } from 'lucide-react';

const groups = [
  { id: '1', name: 'IT Предприниматели', category: 'BUSINESS', members: 124, isPrivate: false, description: 'Сообщество для IT-предпринимателей и стартаперов' },
  { id: '2', name: 'React Разработчики', category: 'PROGRAMMING', members: 89, isPrivate: false, description: 'Обсуждение React, Next.js и экосистемы' },
  { id: '3', name: 'Бегуны Москвы', category: 'SPORT', members: 256, isPrivate: false, description: 'Сообщество бегунов для совместных тренировок' },
  { id: '4', name: 'Финансовая грамотность', category: 'FINANCE', members: 67, isPrivate: true, description: 'Закрытая группа для обсуждения инвестиций' },
];

export default function GroupsPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) return null;

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Группы</h1>
                <p className="text-muted-foreground">Присоединяйтесь к сообществам единомышленников</p>
              </div>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Создать группу
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {groups.map((group) => (
                <Card key={group.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{group.name}</CardTitle>
                      {group.isPrivate ? (
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Globe className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{group.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{group.members} участников</span>
                      </div>
                      <span className="text-xs bg-muted px-2 py-1 rounded-full">{group.category}</span>
                    </div>
                    <Button variant="outline" className="w-full">Присоединиться</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
