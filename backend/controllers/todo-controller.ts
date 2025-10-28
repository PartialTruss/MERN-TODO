import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth-middleware";
import Todo from "../models/todo-model.js";
import { validateTimeFormat } from "../utils/utils.js";

export const createTodo = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const { title, starred, dueDate, dueTime, description } = req.body as Record<string, any>;
        const userId = req.user?.id as string;

        if (!title?.trim()) {
            return res.status(400).json({ message: "Title is required" });
        }

        if (dueTime && !validateTimeFormat(dueTime)) {
            return res
                .status(400)
                .json({ message: "Invalid time format. Use HH:mm" });
        }

        const todo = new Todo({
            title,
            userId,
            starred: !!starred,
            dueDate: dueDate ? new Date(dueDate) : undefined,
            dueTime,
            description,
        });

        const savedTodo = await todo.save();
        res.status(201).json(savedTodo);
    } catch (error: any) {
        res
            .status(500)
            .json({ message: "Error creating todo", error: error.message });
    }
};

export const getTodos = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const userId = req.user?.id as string;
        const { archived } = req.query as Record<string, any>;

        const filter: any = { userId };
        if (archived === "true") {
            filter.archived = true;
        } else {
            filter.archived = { $ne: true };
        }

        const todos = await Todo.find(filter).sort({ createdAt: -1 });

        res.status(200).json(todos);
    } catch (error: any) {
        res
            .status(500)
            .json({ message: "Error fetching todos", error: error.message });
    }
};

export const updateTodo = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const { id } = req.params as Record<string, string>;
        const { title, completed, starred, dueDate, dueTime, description } =
            req.body as Record<string, any>;

        if (dueTime && !validateTimeFormat(dueTime)) {
            return res
                .status(400)
                .json({ message: "Invalid time format. Use HH:mm" });
        }

        const updatedTodo = await Todo.findOneAndUpdate(
            { _id: id, userId: req.user?.id },
            {
                title,
                completed,
                starred,
                dueDate: dueDate ? new Date(dueDate) : undefined,
                dueTime,
                description,
            },
            { new: true, runValidators: true }
        );

        if (!updatedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.status(200).json(updatedTodo);
    } catch (error: any) {
        res
            .status(500)
            .json({ message: "Error updating todo", error: error.message });
    }
};

export const completedTodo = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const { id } = req.params as Record<string, string>;
        const { completed } = req.body as Record<string, any>;

        const todo = await Todo.findOneAndUpdate(
            { _id: id, userId: req.user?.id },
            { completed },
            { new: true }
        );

        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.status(200).json(todo);
    } catch (error: any) {
        res
            .status(500)
            .json({ message: "Error updating todo", error: error.message });
    }
};

export const deleteTodo = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const { id } = req.params as Record<string, string>;

        const deletedTodo = await Todo.findOneAndDelete({
            _id: id,
            userId: req.user?.id,
        });

        if (!deletedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.status(200).json({ message: "Todo deleted successfully" });
    } catch (error: any) {
        res
            .status(500)
            .json({ message: "Error deleting todo", error: error.message });
    }
};

export const archiveTodo = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const { id } = req.params as Record<string, string>;
        const { archived } = req.body as Record<string, any>;

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            { archived },
            { new: true }
        );

        if (!updatedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.json(updatedTodo);
    } catch (error: any) {
        res.status(500).json({ message: "Error updating todo", error });
    }
};
