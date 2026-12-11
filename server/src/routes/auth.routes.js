import express from 'express';
import { login, logout, register, resendVerification, resetPassword, sendResetPassword, veryEmail } from '../controllers/auth.controller.js';

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/verify-email", veryEmail);
router.post("/resend-verification", resendVerification);
router.post("/logout", logout);

router.post("/forgot-password", sendResetPassword);

router.post("/reset-password", resetPassword);
export default router;