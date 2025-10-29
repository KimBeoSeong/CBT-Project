import { Router } from "express";

// 컨트롤러
import { emailController } from "../../controllers/auth/email-controller.js";
import { codeController } from "../../controllers/auth/code-controller.js";
import { adminLoginController } from "../../controllers/auth/admin-login-controller.js";

const router = Router();

router.post('/email', emailController);

router.post('/code', codeController);

router.post('/admin-login', adminLoginController);

export default router;