import { Router } from "express";

import { adminSessionMiddleware } from "../../middlewares/admin-session-middleware.js";

const router = Router();

router.use('/dashboard', adminSessionMiddleware);

router.get('/dashboard', (req, res) => {
  res.render('admin-dashboard');
});

// TODO: dashboard 하위 라우트 추가

export default router;