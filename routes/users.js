import express from "express";
const router = express.Router();
import { profile } from "../controllers/authController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

router.get("/profile", authenticateToken, profile);

export default router;
