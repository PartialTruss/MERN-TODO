export interface Todo {
  _id: string;
  userId: string;
  title: string;
  completed: boolean;
  starred: boolean;
  archived: boolean;
  dueDate?: string | null;
  dueTime?: string | null;
  description?: string | null;
  createdAt: string;
  updatedAt: string;
}

export type TodoStatus = "active" | "archived" | "all";

export interface CreateTodoPayload {
  title: string;
  starred?: boolean;
  dueDate?: string | null;
  dueTime?: string | null;
  description?: string | null;
}

export type UpdateTodoPayload = Partial<
  Pick<
    Todo,
    | "title"
    | "completed"
    | "starred"
    | "archived"
    | "dueDate"
    | "dueTime"
    | "description"
  >
>;

export interface AuthUser {
  id: string;
  email: string;
  username: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: AuthUser;
}

export interface ApiErrorBody {
  error: {
    message: string;
    code?: string;
    details?: unknown;
  };
}
