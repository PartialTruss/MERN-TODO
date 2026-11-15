import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import User from "../models/user.model.js";
import { AppError } from "../utils/AppError.js";
import type { LoginInput, SignupInput } from "../validators/auth.schema.js";

function signToken(payload: {
  id: string;
  email: string;
  username: string;
}): string {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: "2h" });
}

export async function signup(input: SignupInput) {
  const existingEmail = await User.findOne({ email: input.email });
  if (existingEmail) {
    throw new AppError("Email already exists", 409, "EMAIL_EXISTS");
  }

  const existingUsername = await User.findOne({ username: input.username });
  if (existingUsername) {
    throw new AppError("Username already exists", 409, "USERNAME_EXISTS");
  }

  const hashedPassword = await bcrypt.hash(input.password, 10);
  const user = await User.create({
    email: input.email,
    username: input.username,
    password: hashedPassword,
  });

  const token = signToken({
    id: user._id.toString(),
    email: user.email,
    username: user.username,
  });

  return {
    message: "User created successfully",
    token,
    user: {
      id: user._id.toString(),
      email: user.email,
      username: user.username,
    },
  };
}

export async function login(input: LoginInput) {
  const user = await User.findOne({ email: input.email });
  if (!user) {
    throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");
  }

  const isValid = await bcrypt.compare(input.password, user.password);
  if (!isValid) {
    throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");
  }

  const token = signToken({
    id: user._id.toString(),
    email: user.email,
    username: user.username,
  });

  return {
    message: "Login successful",
    token,
    user: {
      id: user._id.toString(),
      email: user.email,
      username: user.username,
    },
  };
}
