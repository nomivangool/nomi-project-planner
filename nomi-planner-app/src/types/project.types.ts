export interface Project {
  id: string;
  user_id: string;
  client_id: string; // Now references clients table
  name: string;
  type: 'fixed' | 'hourly';
  hours: number;
  rate: number;
  deadline: string | null; // ISO date string (YYYY-MM-DD)
  notes: string | null;
  color_idx: number;
  created_at: string;
  updated_at: string;
}

export type ProjectFormData = Omit<Project, 'id' | 'user_id' | 'created_at' | 'updated_at'>;

export interface ProjectWithClient extends Project {
  client_name: string;
  client_company: string | null;
  client_email: string | null;
}

export interface ProjectWithStats extends Project {
  hoursCompleted: number;
  hoursPlanned: number;
  progress: number;
  revenue: number;
  remainingHours: number;
  client_name?: string;
}
