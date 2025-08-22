import express from "express";
import { authenticateJWT, AuthRequest } from "../middleware/auth";

const router = express.Router();

router.get("/", authenticateJWT, (req: AuthRequest, res) => {
  res.json({ message: `Hello ${req.user?.email}, welcome to your dashboard!` });
});

export default router;
