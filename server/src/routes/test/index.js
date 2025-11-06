import { Router } from "express";
//import { loadQuestions } from "../../controllers/test/load-questions.js";
import { verifyCode } from "../../controllers/test/verify-code.js";
import { examQuestionsLoad } from "../../utils/index.js";
import { autoGrade } from '../../controllers/test/auto-grade.js'
import { loadExamQuestions } from "../../services/test/load-exam-questions.js";
import { loadQuestions } from "../../controllers/test/load-questions.js";
import { compareAnswer } from "../../controllers/test/compareAnswer.js";

/**
 * 해당 라우터는 `/test/*`로 접속
 */
const router = Router();

router.get('/examQuestionsLoad/:examId', loadExamQuestions)
//문제 출력
router.get('/examQuestionsLoad/:examId/:testqid', loadExamQuestions)


router.post('/result', compareAnswer);

router.get('/:examId/questions', loadQuestions);

router.post('/verify-code', verifyCode);

router.post('/post-answer', autoGrade);

export default router;