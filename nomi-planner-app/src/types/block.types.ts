export interface TimeBlock {
  id: string;
  user_id: string;
  project_id: string;
  task_id: string | null; // Optional task reference
  date: string; // ISO date string (YYYY-MM-DD)
  start_hour: number; // Decimal hours (e.g., 9.5 = 9:30 AM)
  duration: number; // Hours (0.5, 1, 1.5, 2, 3, 4)
  description: string | null;
  done: boolean;
  created_at: string;
  updated_at: string;
}

export type BlockFormData = Omit<TimeBlock, 'id' | 'user_id' | 'created_at' | 'updated_at'>;
