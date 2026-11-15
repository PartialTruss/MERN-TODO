import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth.js";
import * as authService from "../services/auth.service.js";
import type { LoginInput, SignupInput } from "../validators/auth.schema.js";

export async function signup(req: AuthenticatedRequest, res: Response) {
  const result = await authService.signup(req.body as SignupInput);
  res.status(201).json(result);
}

export async function login(req: AuthenticatedRequest, res: Response) {
  const result = await authService.login(req.body as LoginInput);
  res.status(200).json(result);
}
