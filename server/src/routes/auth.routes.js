import express from 'express';
import { login, register, resendVerification, veryEmail } from '../controllers/auth.controller.js';

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/verify-email", veryEmail);
router.post("/resend-verification", resendVerification);

export default router;