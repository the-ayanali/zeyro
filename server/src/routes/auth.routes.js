import express from 'express';
import { login, register, veryEmail } from '../controllers/auth.controller.js';

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/verify-email", veryEmail);

export default router;