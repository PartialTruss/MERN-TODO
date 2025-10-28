import bcrypt from "bcryptjs";
import express, { Response } from "express";
import jwt from "jsonwebtoken";
import { AuthenticatedRequest } from "../middleware/auth-middleware";
import User from "../models/user-model.js";

const router = express.Router();

router.post("/login", async (req: AuthenticatedRequest, res: Response) => {
    const { email, password } = req.body as Record<string, string>;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email, username: user.username },
            process.env.JWT_SECRET as string,
            { expiresIn: "2h" }
        );

        res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        res.status(500).json({ message: "An error occurred during login" });
    }
});

router.post("/signup", async (req: AuthenticatedRequest, res: Response) => {
    const { email, password, username } = req.body as Record<string, string>;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists!" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ email, password: hashedPassword, username });
        await newUser.save();

        const token = jwt.sign(
            { id: newUser._id, email: newUser.email, username: newUser.username },
            process.env.JWT_SECRET as string,
            { expiresIn: "2h" }
        );

        res.status(201).json({ message: "User created successfully", token });
    } catch (error) {
        res.status(500).json({ message: "An error occurred during signup" });
    }
});

export default router;
