import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";

export function notFoundHandler(_req: Request, _res: Response, next: NextFunction) {
  next(new AppError("Route not found", 404, "NOT_FOUND"));
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        message: err.message,
        code: err.code,
        details: err.details,
      },
    });
    return;
  }

  if (err instanceof Error && err.name === "ValidationError") {
    res.status(400).json({
      error: {
        message: err.message,
        code: "MONGOOSE_VALIDATION",
      },
    });
    return;
  }

  // Duplicate key (e.g. unique email/username)
  if (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code: number }).code === 11000
  ) {
    const keyValue = (err as { keyValue?: Record<string, string> }).keyValue;
    const field = keyValue ? Object.keys(keyValue)[0] : "field";
    res.status(409).json({
      error: {
        message: `${field} already exists`,
        code: "DUPLICATE_KEY",
        details: keyValue,
      },
    });
    return;
  }

  console.error(err);
  res.status(500).json({
    error: {
      message: "Internal server error",
      code: "INTERNAL_ERROR",
    },
  });
}
