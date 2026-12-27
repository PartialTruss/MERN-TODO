import cors from "cors";
import express from "express";
import helmet from "helmet";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.routes.js";
import todoRoutes from "./routes/todo.routes.js";
await connectDB();
const app = express();
app.use(helmet());
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || env.corsOrigins.includes(origin)) {
            callback(null, true);
        }
        else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
}));
app.use(express.json());
app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
});
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
});
