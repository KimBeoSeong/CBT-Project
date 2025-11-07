import { Router } from "express";

// 컨트롤러
import { emailController } from "../../controllers/auth/email-controller.js";
import { codeController } from "../../controllers/auth/code-controller.js";
import { adminLoginController } from "../../controllers/auth/admin-login-controller.js";
import { userSessionController } from "../../controllers/auth/user-session-controller.js";
import { userLoginController } from "../../controllers/auth/user-login-controller.js";
import { registerController } from "../../controllers/auth/register-controller.js";
import { responseEmail } from "../../controllers/auth/response-email.js";
import { checkLoginId } from "../../controllers/auth/check-login-id.js";
import { updatePersonal } from "../../controllers/auth/update-personal.js";

/**
 * 해당 라우터는 `/auth/*`로 접속
 */

const router = Router();

router.post('/email', emailController);

router.post('/email/code', codeController);

router.post('/register', registerController)

router.post('/admin-login', adminLoginController);

router.post('/user-login', userLoginController);

router.post('/check-id', checkLoginId);

router.get('/session', userSessionController);

router.get('/get-email', responseEmail);

router.get('/auth', (req, res) => {
  res.json({ message: 'Auth route is working' });
});

router.put('/update', updatePersonal)

router.get('/agreement', (req, res) => {
  res.render('/views/agreement.Page.html')
})

export default router;