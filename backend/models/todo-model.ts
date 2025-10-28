import mongoose, { Document, Model, Schema } from "mongoose";

export interface TodoDocument extends Document {
    userId: mongoose.Types.ObjectId;
    title: string;
    completed: boolean;
    starred: boolean;
    archived: boolean;
    dueDate?: Date;
    dueTime?: string;
    description?: string;
}

const todoSchema = new Schema<TodoDocument>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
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

const Todo: Model<TodoDocument> = mongoose.model<TodoDocument>("Todo", todoSchema);
export default Todo;
