'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy, Medal, Crown, Flame } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const globalLeaderboard = [
  { rank: 1, username: 'AlexPro', level: 15, xp: 12500, streak: 45, avatar: 'A' },
  { rank: 2, username: 'MariaDev', level: 14, xp: 11200, streak: 38, avatar: 'M' },
  { rank: 3, username: 'CodeMaster', level: 13, xp: 10800, streak: 42, avatar: 'C' },
  { rank: 4, username: 'GoalDigger', level: 12, xp: 9500, streak: 30, avatar: 'G' },
  { rank: 5, username: 'StreakKing', level: 11, xp: 8900, streak: 60, avatar: 'S' },
  { rank: 6, username: 'You', level: 5, xp: 3200, streak: 7, avatar: 'Y', isCurrentUser: true },
];

const weeklyLeaderboard = [
  { rank: 1, username: 'MariaDev', weekXp: 1200, avatar: 'M' },
  { rank: 2, username: 'AlexPro', weekXp: 1100, avatar: 'A' },
  { rank: 3, username: 'You', weekXp: 850, avatar: 'Y', isCurrentUser: true },
];

const getRankIcon = (rank: number) => {
  if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500" />;
  if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
  if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />;
  return <span className="w-5 text-center text-sm font-medium">{rank}</span>;
};

export default function LeaderboardPage() {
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
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="text-center">
              <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold tracking-tight">Лидерборд</h1>
              <p className="text-muted-foreground">Соревнуйтесь с другими пользователями</p>
            </div>

            <Tabs defaultValue="global">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="global">Глобальный</TabsTrigger>
                <TabsTrigger value="weekly">Недельный</TabsTrigger>
                <TabsTrigger value="monthly">Месячный</TabsTrigger>
              </TabsList>

              <TabsContent value="global">
                <Card>
                  <CardHeader>
                    <CardTitle>Глобальный рейтинг</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {globalLeaderboard.map((user) => (
                      <div
                        key={user.rank}
                        className={`flex items-center gap-4 rounded-lg p-3 ${
                          user.isCurrentUser ? 'bg-primary/10 border border-primary/20' : 'hover:bg-accent'
                        }`}
                      >
                        <div className="w-8 flex justify-center">{getRankIcon(user.rank)}</div>
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className={user.isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted'}>
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium">
                            {user.username}
                            {user.isCurrentUser && <span className="text-xs text-primary ml-2">(Вы)</span>}
                          </p>
                          <p className="text-xs text-muted-foreground">Уровень {user.level}</p>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Trophy className="h-4 w-4 text-yellow-500" />
                            <span className="font-medium">{user.xp.toLocaleString()} XP</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Flame className="h-4 w-4 text-orange-500" />
                            <span>{user.streak}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="weekly">
                <Card>
                  <CardHeader>
                    <CardTitle>Недельный рейтинг</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {weeklyLeaderboard.map((user) => (
                      <div
                        key={user.rank}
                        className={`flex items-center gap-4 rounded-lg p-3 ${
                          user.isCurrentUser ? 'bg-primary/10 border border-primary/20' : 'hover:bg-accent'
                        }`}
                      >
                        <div className="w-8 flex justify-center">{getRankIcon(user.rank)}</div>
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className={user.isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted'}>
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium">
                            {user.username}
                            {user.isCurrentUser && <span className="text-xs text-primary ml-2">(Вы)</span>}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Trophy className="h-4 w-4 text-yellow-500" />
                          <span className="font-medium">{user.weekXp} XP</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="monthly">
                <Card>
                  <CardContent className="p-6 text-center text-muted-foreground">
                    <p>Месячный рейтинг будет здесь</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
