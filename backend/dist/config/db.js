import mongoose from "mongoose";
import { env } from "./env.js";
export async function connectDB() {
    try {
        await mongoose.connect(env.mongoUri);
        console.log("MongoDB connected successfully");
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(`Error connecting to MongoDB: ${message}`);
        process.exit(1);
    }
}
