export interface Task {
  id: string;
  user_id: string;
  project_id: string;
  name: string;
  description: string | null;
  estimated_hours: number;
  completed: boolean;
  priority: number; // 0=normal, 1=high, 2=urgent
  order_index: number;
  created_at: string;
  updated_at: string;
}

export type TaskFormData = Omit<Task, 'id' | 'user_id' | 'created_at' | 'updated_at'>;

export interface TaskWithDetails extends Task {
  project_name: string;
  client_name: string;
  hoursLogged: number;
}
