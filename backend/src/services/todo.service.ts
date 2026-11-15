import Todo from "../models/todo.model.js";
import { AppError } from "../utils/AppError.js";
import type {
  CreateTodoInput,
  UpdateTodoInput,
} from "../validators/todo.schema.js";

type TodoStatus = "active" | "archived" | "all";

function parseDueDate(value?: string | null): Date | null | undefined {
  if (value === undefined) return undefined;
  if (value === null || value === "") return null;
  return new Date(value);
}

export async function listTodos(userId: string, status: TodoStatus = "active") {
  const filter: Record<string, unknown> = { userId };

  if (status === "active") {
    filter.archived = { $ne: true };
  } else if (status === "archived") {
    filter.archived = true;
  }

  return Todo.find(filter).sort({ createdAt: -1 }).lean();
}

export async function createTodo(userId: string, input: CreateTodoInput) {
  const todo = await Todo.create({
    userId,
    title: input.title,
    starred: !!input.starred,
    dueDate: parseDueDate(input.dueDate ?? undefined),
    dueTime: input.dueTime ?? undefined,
    description: input.description ?? undefined,
  });

  return todo;
}

export async function updateTodo(
  userId: string,
  todoId: string,
  input: UpdateTodoInput
) {
  const update: Record<string, unknown> = { ...input };

  if ("dueDate" in input) {
    update.dueDate = parseDueDate(input.dueDate ?? null);
  }

  const todo = await Todo.findOneAndUpdate(
    { _id: todoId, userId },
    update,
    { new: true, runValidators: true }
  );

  if (!todo) {
    throw new AppError("Todo not found", 404, "TODO_NOT_FOUND");
  }

  return todo;
}

export async function setCompleted(
  userId: string,
  todoId: string,
  completed: boolean
) {
  return updateTodo(userId, todoId, { completed });
}

export async function setStarred(
  userId: string,
  todoId: string,
  starred: boolean
) {
  return updateTodo(userId, todoId, { starred });
}

export async function setArchived(
  userId: string,
  todoId: string,
  archived: boolean
) {
  return updateTodo(userId, todoId, { archived });
}

export async function deleteTodo(userId: string, todoId: string) {
  const deleted = await Todo.findOneAndDelete({ _id: todoId, userId });

  if (!deleted) {
    throw new AppError("Todo not found", 404, "TODO_NOT_FOUND");
  }

  return { message: "Todo deleted successfully" };
}
