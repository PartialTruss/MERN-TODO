import { Document, Types } from "mongoose";

export interface UserDocument extends Document {
  _id: Types.ObjectId;
  username: string;
  email: string;
  password: string;
}

export interface TodoDocument extends Document {
  userId: Types.ObjectId;
  title: string;
  completed: boolean;
  starred: boolean;
  archived: boolean;
  dueDate?: Date;
  dueTime?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DecodedToken {
  id: string;
  email: string;
  username: string;
}
