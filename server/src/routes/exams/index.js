import { Router } from "express";

// 컨트롤러
import { getExamsController } from "../../controllers/exams/get-exams-controller.js";
import { getExamQuestionList } from "../../controllers/exams/get-questionlist.js";

import { insertExamApply } from "../../controllers/exams/insert-exam-apply.js";
import { getExamDetail } from "../../controllers/exams/get-exam-detail.js";
import { getAllExams } from "../../controllers/exams/get-all-exams.js";

/**
 * 해당 라우터는 `/exams/*`로 접속
 */
const router = Router();

// 시험상세페이지
router.get('/detail', (req, res) => {
  res.render('admin/exam-detail');
});

router.get('/examinfo/:id', getExamDetail);


//router.get('/examApply', getExamDetail);


router.post('/applyComplete', insertExamApply);

//관리자 시험 등록
router.get('/register',(req,res)=>{
    res.render('admin/exam-config');
})

router.get('/searchExamQuestion',getExamQuestionList);

export default router;