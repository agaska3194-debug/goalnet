import { Injectable, NotFoundException } from '@nestjs/common';

export interface Goal {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class GoalsService {
  private goals: Goal[] = [];

  findAll(): Goal[] {
    return this.goals;
  }

  findOne(id: string): Goal {
    const goal = this.goals.find((g) => g.id === id);
    if (!goal) {
      throw new NotFoundException(`Goal with id ${id} not found`);
    }
    return goal;
  }

  create(title: string, description?: string): Goal {
    const goal: Goal = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.goals.push(goal);
    return goal;
  }

  update(id: string, updates: Partial<Omit<Goal, 'id' | 'createdAt'>>): Goal {
    const goal = this.findOne(id);
    Object.assign(goal, { ...updates, updatedAt: new Date() });
    return goal;
  }

  remove(id: string): void {
    const index = this.goals.findIndex((g) => g.id === id);
    if (index === -1) {
      throw new NotFoundException(`Goal with id ${id} not found`);
    }
    this.goals.splice(index, 1);
  }
}