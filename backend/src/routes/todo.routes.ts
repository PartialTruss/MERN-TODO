import { Router } from "express";
import * as todoController from "../controllers/todo.controller.js";
import { authMiddleware } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createTodoSchema,
  listTodosQuerySchema,
  toggleArchiveSchema,
  toggleCompleteSchema,
  toggleStarSchema,
  updateTodoSchema,
} from "../validators/todo.schema.js";

const router = Router();

router.use(authMiddleware);

router.get(
  "/",
  validate(listTodosQuerySchema, "query"),
  asyncHandler(todoController.listTodos)
);

router.post(
  "/",
  validate(createTodoSchema),
  asyncHandler(todoController.createTodo)
);

router.patch(
  "/:id",
  validate(updateTodoSchema),
  asyncHandler(todoController.updateTodo)
);

router.patch(
  "/:id/complete",
  validate(toggleCompleteSchema),
  asyncHandler(todoController.completeTodo)
);

router.patch(
  "/:id/star",
  validate(toggleStarSchema),
  asyncHandler(todoController.starTodo)
);

router.patch(
  "/:id/archive",
  validate(toggleArchiveSchema),
  asyncHandler(todoController.archiveTodo)
);

router.delete("/:id", asyncHandler(todoController.deleteTodo));

export default router;
