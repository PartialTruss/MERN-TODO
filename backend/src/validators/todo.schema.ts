import { z } from "zod";

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** Accepts ISO datetime, YYYY-MM-DD, or null to clear */
const dueDateSchema = z
  .union([
    z.string().min(1).refine((v) => !Number.isNaN(Date.parse(v)), {
      message: "Invalid date",
    }),
    z.null(),
  ])
  .optional();

export const createTodoSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  starred: z.boolean().optional(),
  dueDate: dueDateSchema,
  dueTime: z
    .string()
    .regex(timeRegex, "Invalid time format. Use HH:mm")
    .optional()
    .nullable(),
  description: z.string().max(2000).optional().nullable(),
});

export const updateTodoSchema = z
  .object({
    title: z.string().trim().min(1, "Title is required").max(200).optional(),
    completed: z.boolean().optional(),
    starred: z.boolean().optional(),
    archived: z.boolean().optional(),
    dueDate: dueDateSchema,
    dueTime: z
      .string()
      .regex(timeRegex, "Invalid time format. Use HH:mm")
      .optional()
      .nullable(),
    description: z.string().max(2000).optional().nullable(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });

export const toggleCompleteSchema = z.object({
  completed: z.boolean(),
});

export const toggleStarSchema = z.object({
  starred: z.boolean(),
});

export const toggleArchiveSchema = z.object({
  archived: z.boolean(),
});

export const listTodosQuerySchema = z.object({
  status: z.enum(["active", "archived", "all"]).optional().default("active"),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
