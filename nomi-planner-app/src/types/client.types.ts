export interface Client {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  notes: string | null;
  color_idx: number;
  created_at: string;
  updated_at: string;
}

export type ClientFormData = Omit<Client, 'id' | 'user_id' | 'created_at' | 'updated_at'>;

export interface ClientWithStats extends Client {
  projectCount: number;
  totalRevenue: number;
  totalHours: number;
}
