'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/lib/utils';
import {
  Target,
  CheckSquare,
  Users,
  Trophy,
  MessageSquare,
  LogOut,
  Flame,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navigation = [
  { name: 'Дашборд', href: '/dashboard', icon: Target },
  { name: 'Цели', href: '/goals', icon: Target },
  { name: 'Задачи', href: '/tasks', icon: CheckSquare },
  { name: 'Группы', href: '/groups', icon: Users },
  { name: 'Лидерборд', href: '/leaderboard', icon: Trophy },
  { name: 'Чат', href: '/chat', icon: MessageSquare },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  return (
    <div className="flex h-full w-64 flex-col border-r bg-card">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Target className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">GOALNET</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t p-4">
        <div className="mb-4 flex items-center gap-3 rounded-lg bg-muted p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium">{user?.username || 'User'}</p>
            <p className="text-xs text-muted-foreground">
              Уровень 1 • 0 XP
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-muted-foreground"
          onClick={() => {
            logout();
            localStorage.removeItem('refreshToken');
          }}
        >
          <LogOut className="h-4 w-4" />
          Выйти
        </Button>
      </div>
    </div>
  );
}
