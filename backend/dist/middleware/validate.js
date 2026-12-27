import { AppError } from "../utils/AppError.js";
export function validate(schema, target = "body") {
    return (req, _res, next) => {
        const result = schema.safeParse(req[target]);
        if (!result.success) {
            next(new AppError("Validation failed", 400, "VALIDATION_ERROR", {
                issues: result.error.issues.map((issue) => ({
                    path: issue.path.join("."),
                    message: issue.message,
                })),
            }));
            return;
        }
        req[target] = result.data;
        next();
    };
}
