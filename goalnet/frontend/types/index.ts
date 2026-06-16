export interface User {
  id: string;
  email: string;
  username: string;
  role: 'USER' | 'MODERATOR' | 'ADMIN';
  isPremium: boolean;
  profile?: Profile;
  leaderboard?: Leaderboard;
}

export interface Profile {
  id: string;
  avatar?: string;
  bio?: string;
  age?: number;
  city?: string;
  interests: string[];
  currentGoal?: string;
  streak: number;
  level: number;
  xp: number;
  totalTasksCompleted: number;
  goalsCompleted: number;
}

export interface Leaderboard {
  totalXp: number;
  rank?: number;
  weekXp: number;
  monthXp: number;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  category: string;
  status: 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'FAILED';
  progress: number;
  estimatedWeeks?: number;
  startDate: string;
  endDate?: string;
  completedAt?: string;
  steps: GoalStep[];
  aiRoadmap?: any;
}

export interface GoalStep {
  id: string;
  title: string;
  description?: string;
  order: number;
  status: string;
  completedAt?: string;
}

export interface DailyTask {
  id: string;
  title: string;
  description?: string;
  type: 'LEARNING' | 'ACTION' | 'REFLECTION';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'SKIPPED';
  xpReward: number;
  dueDate: string;
  completedAt?: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  category: string;
}

export interface ApiResponse<T> {
  data: T;
  statusCode: number;
  message: string;
  timestamp: string;
}
