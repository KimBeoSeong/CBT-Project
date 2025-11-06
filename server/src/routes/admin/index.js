import { Router } from "express";

import { adminSessionMiddleware } from "../../middlewares/admin-session-middleware.js";
import { pool } from "../../libs/mysql.js";
import { getAllQuestions } from "../../controllers/questions/list.js";
import { getExamineesList } from "../../controllers/admin/get-examinees-list.js";
import { getExamineeDetail } from "../../controllers/admin/get-examinee-detail.js";
import { putBannedController } from "../../controllers/admin/put-banned-controller.js";

import { getActiveTest } from "../../controllers/test/get-active-test.js";
import { loadExamineeSession } from "../../controllers/admin/load-examinee-session.js";
import { getExamineeSession } from "../../services/admin/get-examinee-session.js";
import { patchStatus } from "../../controllers/admin/patch-status.js";
import { getExamineeExams } from "../../controllers/admin/get-examinee-exams.js";

/**
 * 해당 라우터는 `/admin/*`로 접속
 */

const router = Router();

router.post('/exam/register', (req, res) => {
  console.log(req.body);
  res.json({ message: '요청을 받았음' });
});

/**
 * `/admin/dashboard` 경로를 지나는 모든 하위 패스는 해당 미들웨어를 통과하게 됨
 * 관리자의 세션이 존재하는 지 검증하고 세션 미존재 시, 로그인 페이지 리다이렉트
 */
router.use('/dashboard', adminSessionMiddleware);

router.get('/dashboard', (req, res) => {
  res.render('admin/admin-dashboard');
});

router.get('/monitor', (req, res) => res.render('admin/monitor'));

router.get('/monitor/:examId', loadExamineeSession);

router.get('/get-test', getActiveTest);

router.get("/examinee/:examId/data", patchStatus);

//수험생 정보
router.get('/studentInfo', (req, res) => {
  res.render('admin/studentInfo');
});

router.get('/get-students', async (req, res) => {
  console.log('요청 잘 받음');
  const [response] = await pool.query('select * from examinee_user');

  const result = response.map(({ password_hash, ...rest }) => rest)

  res.json({
    data: result,
  });
});

//문제 조회
router.get('/questions', getAllQuestions);

//관리자 시험목록
router.get('/examlist', (req, res) => res.render('admin/admin-examlist'));



//exams/register 로 시험등록 페이지 접속가능 routes/exams/index.js 참조


// 시험등록
router.get('/config', (req, res) => {
  res.render('admin/exam-config');
  //res.send('fewfewfewfew')
});

router.get('/examinee', async (req, res) => {
  const examinees = await getExamineesList(req, res);
  console.log(examinees);
  
  res.render('admin/examinees-list', { examinees });
});

// 관리자 수험생 상세 페이지
router.get('/examinee/detail/:userId', async (req, res) => {
  const examineeInfo = await getExamineeDetail(req, res);
  const examineeExams = await getExamineeExams(req, res);
  

  res.render('admin/examinee-detail', { examineeInfo, examineeExams});
});

router.put('/toggleBanned', putBannedController);

router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("세션 삭제 중 오류 발생:", err);
      return res.render('error');
    }
  });

  res.redirect('/pages/admin/login');
});

export default router;