import type {
  CreateTodoPayload,
  Todo,
  TodoStatus,
  UpdateTodoPayload,
} from "../types/todo";
import { api } from "./client";

export async function fetchTodos(status: TodoStatus = "active"): Promise<Todo[]> {
  const { data } = await api.get<Todo[]>("/todos", { params: { status } });
  return data;
}

export async function createTodo(payload: CreateTodoPayload): Promise<Todo> {
  const { data } = await api.post<Todo>("/todos", payload);
  return data;
}

export async function updateTodo(
  id: string,
  payload: UpdateTodoPayload
): Promise<Todo> {
  const { data } = await api.patch<Todo>(`/todos/${id}`, payload);
  return data;
}

export async function completeTodo(id: string, completed: boolean): Promise<Todo> {
  const { data } = await api.patch<Todo>(`/todos/${id}/complete`, { completed });
  return data;
}

export async function starTodo(id: string, starred: boolean): Promise<Todo> {
  const { data } = await api.patch<Todo>(`/todos/${id}/star`, { starred });
  return data;
}

export async function archiveTodo(id: string, archived: boolean): Promise<Todo> {
  const { data } = await api.patch<Todo>(`/todos/${id}/archive`, { archived });
  return data;
}

export async function deleteTodo(id: string): Promise<void> {
  await api.delete(`/todos/${id}`);
}
