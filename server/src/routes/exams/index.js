import { Router } from "express";

// 컨트롤러
import { getExamsController } from "../../controllers/exams/get-exams-controller.js";
import { applyCheckController, examListController } from "../../controllers/exams/exam-list-controller.js"
import { examApplyController } from "../../controllers/exams/exam-apply-controller.js";
import { applyCompleteController, examCheckController } from "../../controllers/exams/exam-check-controller.js";

/**
 * 해당 라우터는 `/exams/*`로 접속
 */
const router = Router();

router.get('/', getExamsController)

router.post('/examList', examListController);

router.post('/examApply', examApplyController);

router.post('/examCheck', examCheckController);

router.post('/applyComplete', applyCompleteController);

router.post('/checkApply', applyCheckController);

export default router;