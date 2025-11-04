import { Router } from "express";

// 컨트롤러
import { getExamsController } from "../../controllers/exams/get-exams-controller.js";
import { examListController } from "../../controllers/exams/exam-list-controller.js"
import { getExamDetail } from "../../controllers/exams/get-exam-detail.js";
import { examCheckController } from "../../controllers/exams/exam-check-controller.js";

/**
 * 해당 라우터는 `/exams/*`로 접속
 */
const router = Router();

router.get('/', getExamsController);

router.get('/examList', examListController);

router.get('/examApply', getExamDetail);

// 시험상세페이지
router.get('/detail', (req, res) => {
  res.render('admin/exam-detail');
});

router.get('/examinfo/:id', getExamDetail);

router.post('/examCheck', examCheckController);

export default router;