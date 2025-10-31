import { Router } from "express";
import { loadQuestions } from "../../controllers/test/load-questions.js";

const router = Router();

router.get('/:examId/questions', loadQuestions);

export default router;