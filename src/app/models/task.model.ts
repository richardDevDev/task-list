export type TaskId = string;

export interface Task {
  id: TaskId;          // identificador único
  title: string;       // texto de la tarea
  completed: boolean;  // estado
  createdAt: number;   // epoch ms, útil para ordenar o depurar
}
