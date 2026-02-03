import { Router } from "express";
import { login, register,logout,sendEmail } from "../controller/auth.controller";
import { authMiddleware } from "../../../middleware/auth.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", authMiddleware, logout);
router.post("/send", sendEmail);


export default router;
