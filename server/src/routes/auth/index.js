import { Router } from "express";

// 컨트롤러
import { emailController } from "../../controllers/auth/email-controller.js";
import { codeController } from "../../controllers/auth/code-controller.js";
import { adminLoginController } from "../../controllers/auth/admin-login-controller.js";
import { userSessionController } from "../../controllers/auth/user-session-controller.js";
import { userLoginController } from "../../controllers/auth/user-login-controller.js";
import { registerController } from "../../controllers/auth/register-controller.js";

/**
 * 해당 라우터는 `/auth/*`로 접속
 */

const router = Router();

router.post('/email', emailController);

router.post('/email/code', codeController);

router.post('/register', registerController)

router.post('/admin-login', adminLoginController);

router.post('/user-login', userLoginController);

router.get('/session', userSessionController);

router.get('/auth', (req, res) => {
  res.json({ message: 'Auth route is working' });
});

export default router;