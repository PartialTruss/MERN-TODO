import express, { Response } from "express";
import { AuthenticatedRequest } from "../middleware/auth-middleware";
import User from "../models/user-model.js";

const router = express.Router();

router.get("/", async (req: AuthenticatedRequest, res: Response) => {
    try {
        const { username } = req.query as Record<string, string>;

        if (!username) {
            return res.status(400).json({ message: "Username is required" });
        }

        const user = await User.findOne({ username }, "username");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
});

export default router;
