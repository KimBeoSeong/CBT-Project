import { Router } from "express";

// 컨트롤러
import { getExamsController } from "../../controllers/exams/get-exams-controller.js";
import { examListController } from "../../controllers/exams/exam-list-controller.js"
import { getExamDetail } from "../../controllers/exams/get-exam-detail.js";
import { examCheckController } from "../../controllers/exams/exam-check-controller.js";
<<<<<<< HEAD
import { getMyExamApplies } from "../../controllers/exams/get-my-exam-applies.js";
import { loadExamineeInfo } from "../../controllers/auth/load_ExamineeInfo.js";
=======
import { getExamQuestionList } from "../../controllers/exams/get-questionlist.js";
>>>>>>> 25482eb4a15051f2e6643103db9cc56014c1ac82

/**
 * 해당 라우터는 `/exams/*`로 접속
 */
const router = Router();

router.get('/', getExamsController);

router.post('/examList', examListController);

router.get('/examApply', getExamDetail);

router.post('/examCheck', examCheckController);

<<<<<<< HEAD
router.get('/my-applies', getMyExamApplies);

router.get('examineesInfo', loadExamineeInfo); 
=======
//관리자 시험 등록
router.get('/register',(req,res)=>{
    res.render('admin/exam-config');
})

router.get('/searchExamQuestion',getExamQuestionList);
>>>>>>> 25482eb4a15051f2e6643103db9cc56014c1ac82

export default router;