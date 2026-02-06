
export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export enum Recurrence {
  NONE = 'none',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly'
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  priority: Priority;
  tags: string[];
  completed: boolean;
  dueDate?: string;
  recurrence: Recurrence;
  createdAt: string;
  updatedAt: string;
}

export interface CloudEvent {
  id: string;
  topic: 'task-events' | 'reminders' | 'task-updates';
  type: string;
  data: any;
  timestamp: string;
}

export type AppTab = 'dashboard' | 'specs' | 'code' | 'infra';
