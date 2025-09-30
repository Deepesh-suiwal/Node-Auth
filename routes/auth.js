import express from "express";
const router = express.Router();
import { login, register } from "../controllers/authController.js";

router.post("/signup", register);
router.post("/login", login);

export default router;
