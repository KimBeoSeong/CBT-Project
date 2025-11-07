import { Router, urlencoded } from "express";

// 페이지 렌더링 전용 라우터
import pagesRouter from './pages/index.js';

import authRouter from './auth/index.js';
import adminRouter from './admin/index.js';
import examsRouter from './exams/index.js';
import questionsRouter from './questions/index.js';
import testRouter from './test/index.js';

export const router = Router();

router.get("/", (req, res) => {
  res.json({
    name: "cbt-api",
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

router.use('/pages', pagesRouter);

router.use('/auth', authRouter);

router.use('/admin', adminRouter);

router.use('/exams', examsRouter);

router.use('/questions', questionsRouter);

router.use('/test', testRouter);



router.post('/examRegister', (req, res) => {
  const registeredExams = [];
  const { enterExam, examStartDate, examEndDate, registerDate } = req.body;


  const isDuplicate = registeredExams.some(
    exam =>
      exam.enterExam === enterExam && exam.registerDate === registerDate
  );

  if (isDuplicate) {
    return res.status(400).json({ message: '이미 등록된 시험입니다.' });
  }

  registeredExams.push({ enterExam, registerDate, examStartDate, examEndDate });
  console.log('등록 완료:', registeredExams);

  res.json({ message: '등록이 완료되었습니다.' });
});