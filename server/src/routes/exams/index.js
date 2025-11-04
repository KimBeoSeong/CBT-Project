import { Router } from "express";

// 컨트롤러
import { getExamsController } from "../../controllers/exams/get-exams-controller.js";
import { examListController } from "../../controllers/exams/exam-list-controller.js"
import { getExamDetail } from "../../controllers/exams/get-exam-detail.js";
import { examCheckController } from "../../controllers/exams/exam-check-controller.js";
import { getMyExamApplies } from "../../controllers/exams/get-my-exam-applies.js";
import { loadExamineeInfo } from "../../controllers/auth/load_ExamineeInfo.js";

/**
 * 해당 라우터는 `/exams/*`로 접속
 */
const router = Router();

router.get('/', getExamsController);

router.post('/examList', examListController);

router.get('/examApply', getExamDetail);

router.post('/examCheck', examCheckController);

router.get('/my-applies', getMyExamApplies);

router.get('examineesInfo', loadExamineeInfo); 

export default router;