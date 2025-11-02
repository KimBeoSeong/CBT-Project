import { Router } from "express";

import { adminSessionMiddleware } from "../../middlewares/admin-session-middleware.js";

/**
 * 해당 라우터는 `/admin/*`로 접속
 */

const router = Router();

router.post('/exam/register', (req, res) => {
  console.log(req.body);
  res.json({ message: '요청을 받았음' });
});

/**
 * `/admin/dashboard` 경로를 지나는 모든 하위 패스는 해당 미들웨어를 통과하게 됨
 * 관리자의 세션이 존재하는 지 검증하고 세션 미존재 시, 로그인 페이지 리다이렉트
 */
router.use('/dashboard', adminSessionMiddleware);

router.get('/dashboard', (req, res) => {
  res.render('admin/admin-dashboard');
});

// TODO: dashboard 하위 라우트 추가
router.get('/dashboard/exam/register', (req, res) => {
  res.render('admin/exam-register');
});

// TODO: dashboard 하위 라우트 추가
router.get('/examlist', (req, res) => {
  res.render('admin/admin-examlist');
});

export default router;