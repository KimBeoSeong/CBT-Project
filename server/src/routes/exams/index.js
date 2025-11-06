import { Router } from "express";

// 컨트롤러
import { getExamsController } from "../../controllers/exams/get-exams-controller.js";
import { getExamQuestionList } from "../../controllers/exams/get-questionlist.js";

import { applyCheckController, examListController } from "../../controllers/exams/exam-list-controller.js"
import { applyCompleteController, examCheckController } from "../../controllers/exams/exam-check-controller.js";
import { getExamDetail } from "../../controllers/exams/get-exam-detail.js";
import { getAllExams } from "../../controllers/exams/get-all-exams.js";
import { deleteExamDetail } from "../../controllers/exams/delete-exam-detail.js";

/**
 * 해당 라우터는 `/exams/*`로 접속
 */
const router = Router();

router.get('/examList', examListController);

// 시험상세페이지
router.get('/detail/:id', getExamDetail);
// router.get('/examinfo/:id', getExamDetail);

//시험삭제
router.delete('/:id',deleteExamDetail);

router.post('/examCheck', examCheckController);

//router.get('/examApply', getExamDetail);

router.post('/applyComplete', applyCompleteController);

router.post('/checkApply', applyCheckController);

//관리자 시험 등록
router.get('/register',(req,res)=>{
    res.render('admin/exam-config');
})

router.get('/searchExamQuestion', getExamQuestionList);

export default router;