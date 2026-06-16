'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageSquare, Send, Users } from 'lucide-react';

const messages = [
  { id: '1', user: 'AlexPro', content: 'Привет всем! Как продвигается работа над целями?', time: '10:30', avatar: 'A' },
  { id: '2', user: 'MariaDev', content: 'Я сегодня завершила свой первый MVP! 🎉', time: '10:32', avatar: 'M' },
  { id: '3', user: 'CodeMaster', content: 'Поздравляю! Какой стек использовала?', time: '10:33', avatar: 'C' },
  { id: '4', user: 'MariaDev', content: 'Next.js + Prisma + PostgreSQL. Очень крутая комбинация!', time: '10:35', avatar: 'M' },
  { id: '5', user: 'You', content: 'Тоже работаю над похожим проектом. Можем обменяться опытом?', time: '10:36', avatar: 'Y', isCurrentUser: true },
];

export default function ChatPage() {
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
        <main className="flex-1 overflow-hidden p-6">
          <div className="mx-auto max-w-4xl h-full flex flex-col">
            <div className="flex items-center gap-4 mb-4 pb-4 border-b">
              <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-semibold">IT Предприниматели</h2>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3 w-3" />
                  <span>124 участника</span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.isCurrentUser ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${
                    msg.isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted'
                  }`}>
                    {msg.avatar}
                  </div>
                  <div className={`max-w-[70%] rounded-lg p-3 ${
                    msg.isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted'
                  }`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium">{msg.user}</span>
                      <span className="text-xs opacity-70">{msg.time}</span>
                    </div>
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Input placeholder="Напишите сообщение..." className="flex-1" />
              <Button size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
