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

export interface UserDocument extends Document {
    username: string;
    email: string;
    password: string;
}