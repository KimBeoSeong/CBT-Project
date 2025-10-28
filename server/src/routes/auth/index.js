import { Router } from "express";

import { emailController } from "#controllers/auth/email-controller.js";

const router = Router();

router.post('/email', emailController);

export default router;