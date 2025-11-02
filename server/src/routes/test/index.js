import { Router } from "express";
import { loadQuestions } from "../../controllers/test/load-questions.js";
import { verifyCode } from "../../controllers/test/verify-code.js";

const router = Router();

router.get('/:examId/questions', loadQuestions);

router.post('/verify-code', verifyCode);

export default router;