export interface Habit {
  id: number;
  name: string;
  frequency: string;
  color: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface HabitCompletion {
  id: number;
  habit_id: number;
  completed_date: string;
  created_at: string;
}

export interface HabitCreate {
  name: string;
  frequency?: string;
  color?: string;
}

export interface HabitUpdate {
  name?: string;
  frequency?: string;
  color?: string;
}

export interface CompletionCreate {
  habit_id: number;
  completed_date: string;
}
