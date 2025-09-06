export type task = {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
  completed: boolean;
  progress: number; // 0-100
}
