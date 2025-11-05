import { Router } from "express";
//import { loadQuestions } from "../../controllers/test/load-questions.js";
import { verifyCode } from "../../controllers/test/verify-code.js";
import { examQuestionsLoad } from "../../utils/index.js";

//아마 test가 앞에 붙어야함
const router = Router();
router.get('/examQuestionsLoad/:examId',examQuestionsLoad)
//문제 출력
router.get('/examQuestionsLoad/:examId/:testqid',examQuestionsLoad)


//router.get('/:examId/questions', loadQuestions);

router.post('/verify-code', verifyCode);

export default router;