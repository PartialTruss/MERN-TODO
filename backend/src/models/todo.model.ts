import mongoose, { Model, Schema } from "mongoose";
import { TodoDocument } from "./types.js";

const todoSchema = new Schema<TodoDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    starred: {
      type: Boolean,
      default: false,
    },
    archived: {
      type: Boolean,
      default: false,
    },
    dueDate: {
      type: Date,
      required: false,
    },
    dueTime: {
      type: String,
      required: false,
    },
    description: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

todoSchema.index({ userId: 1, archived: 1, createdAt: -1 });

const Todo: Model<TodoDocument> = mongoose.model<TodoDocument>(
  "Todo",
  todoSchema
);

export default Todo;
