import { Router } from "express";
import { loadQuestions } from "../../controllers/test/load-questions.js";
import { verifyCode } from "../../controllers/test/verify-code.js";
import { autoGrade } from '../../controllers/test/auto-grade.js'

const router = Router();

router.get('/:examId/questions', loadQuestions);

router.post('/verify-code', verifyCode);

router.post('/post-answer', autoGrade);

export default router;