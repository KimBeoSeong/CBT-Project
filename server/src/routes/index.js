import { Router } from "express";

// 페이지 렌더링 전용 라우터
import fileRouter from './files.js';
import authRouter from './auth/index.js';
import adminRouter from './admin/index.js';
import examsRouter from './exams/index.js';
import questionsRouter from './questions/index.js'
import postRouter from './post/index.js';

export const router = Router();

router.get("/", (req, res) => {
  res.json({
    name: "cbt-api",
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

router.use('/pages', fileRouter);

router.use('/auth', authRouter);

router.use('/admin', adminRouter);

router.use('/exams', examsRouter);

router.use('/questions', questionsRouter);

router.use('/post', postRouter);

router.post('/examRegister', (req, res) => {
  console.log(req.body);
  res.json({ message: '요청을 받았음' });
});

