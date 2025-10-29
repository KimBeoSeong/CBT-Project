import { Router } from "express";

// 컨트롤러
import { emailController } from "../../controllers/auth/email-controller.js";
import { codeController } from "../../controllers/auth/code-controller.js";
import { adminLoginController } from "../../controllers/auth/admin-login-controller.js";
import { userSessionController } from "../../controllers/auth/user-session-controller.js";
import { userLoginController } from "../../controllers/auth/user-login-controller.js";

const router = Router();

router.post('/email', emailController);

router.post('/email/code', codeController);

router.post('/admin-login', adminLoginController);

router.post('/user-login', userLoginController);

router.get('/session', userSessionController);

export default router;