import { Router } from "express";

import { emailController } from "../../controllers/auth/email-controller.js";
import { codeController } from "../../controllers/auth/code-controller.js";

const router = Router();

router.post('/email', emailController);

router.post('/code', codeController);

export default router;