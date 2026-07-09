export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  dueDate: Date;
}

export interface ApiTodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number
}