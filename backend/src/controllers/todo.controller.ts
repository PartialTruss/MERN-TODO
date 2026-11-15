import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth.js";
import { AppError } from "../utils/AppError.js";
import * as todoService from "../services/todo.service.js";
import type {
  CreateTodoInput,
  UpdateTodoInput,
} from "../validators/todo.schema.js";

function requireUserId(req: AuthenticatedRequest): string {
  if (!req.user?.id) {
    throw new AppError("Unauthorized", 401, "UNAUTHORIZED");
  }
  return req.user.id;
}

export async function listTodos(req: AuthenticatedRequest, res: Response) {
  const userId = requireUserId(req);
  const status =
    (req.query.status as "active" | "archived" | "all" | undefined) ??
    "active";
  const todos = await todoService.listTodos(userId, status);
  res.status(200).json(todos);
}

export async function createTodo(req: AuthenticatedRequest, res: Response) {
  const userId = requireUserId(req);
  const todo = await todoService.createTodo(
    userId,
    req.body as CreateTodoInput
  );
  res.status(201).json(todo);
}

export async function updateTodo(req: AuthenticatedRequest, res: Response) {
  const userId = requireUserId(req);
  const todo = await todoService.updateTodo(
    userId,
    req.params.id,
    req.body as UpdateTodoInput
  );
  res.status(200).json(todo);
}

export async function completeTodo(req: AuthenticatedRequest, res: Response) {
  const userId = requireUserId(req);
  const todo = await todoService.setCompleted(
    userId,
    req.params.id,
    req.body.completed
  );
  res.status(200).json(todo);
}

export async function starTodo(req: AuthenticatedRequest, res: Response) {
  const userId = requireUserId(req);
  const todo = await todoService.setStarred(
    userId,
    req.params.id,
    req.body.starred
  );
  res.status(200).json(todo);
}

export async function archiveTodo(req: AuthenticatedRequest, res: Response) {
  const userId = requireUserId(req);
  const todo = await todoService.setArchived(
    userId,
    req.params.id,
    req.body.archived
  );
  res.status(200).json(todo);
}

export async function deleteTodo(req: AuthenticatedRequest, res: Response) {
  const userId = requireUserId(req);
  const result = await todoService.deleteTodo(userId, req.params.id);
  res.status(200).json(result);
}
