export type UserRole = 'user' | 'admin';
export type TaskStatus = 'Todo' | 'In Progress' | 'Completed';

export interface Profile {
  id: string; // UUID
  email: string;
  role: UserRole;
  created_at: string; // ISO DateTime string
}

export interface Task {
  id: string; // UUID
  user_id: string; // UUID
  title: string;
  description: string | null;
  status: TaskStatus;
  created_at: string; // ISO DateTime string
}

export interface AdminStats {
  totalUsers: number;
  totalTasks: number;
  todoTasks: number;
  inProgressTasks: number;
  completedTasks: number;
}
