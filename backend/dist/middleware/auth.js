import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
export function authMiddleware(req, _res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
        next(new AppError("Unauthorized", 401, "UNAUTHORIZED"));
        return;
    }
    const token = authHeader.slice(7);
    if (!token) {
        next(new AppError("Unauthorized", 401, "UNAUTHORIZED"));
        return;
    }
    try {
        req.user = jwt.verify(token, env.jwtSecret);
        next();
    }
    catch {
        next(new AppError("Invalid or expired token", 401, "INVALID_TOKEN"));
    }
}
