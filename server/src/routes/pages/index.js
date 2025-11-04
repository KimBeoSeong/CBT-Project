// src/routes/files.js

import { Router } from "express";

/**
 * 해당 라우터는 `/pages/*`로 접속
 */
const router = Router();


/**
 * 메인 페이지
 */
router.get("/", (req, res) => res.render("main/index"));

router.get("/my-page", async (req, res) => {
  const userInfo = await loadExamineeInfo(req, res)
  const finish_exam = await getMyExamApplies(req, res)
  console.log("/my-page : ", finish_exam)
  res.render("main/my-page", {userInfo:userInfo[0], finish_exam:finish_exam})
});


router.get("/infoMo", (req, res)=> res.render("main/my-pageModify"))


router.post("/deleteExam", async (req, res) => {
  const applicationId = Number(req.body.application_id);
  if (!applicationId) {
    return res.status(400).send("잘못된 요청입니다.");
  }

  try {
    await pool.query("DELETE FROM examinee_exam_session WHERE application_id = ?", [applicationId]);
    await pool.query("DELETE FROM examinee_applies WHERE application_id = ?", [applicationId]);
    res.redirect("/pages/my-page");
  } catch (err) {
    console.error("삭제 중 오류 발생:", err);
    res.status(500).send("삭제 중 오류가 발생했습니다.");
  }
});

//디버그용
router.post("/deleteExam", (req, res) => {
  console.log("req.body:", req.body);
  res.send("확인");
});


router.get("/my-page", (req, res) => res.render("main/my-page"));


/**
 * 인증 관련 페이지
 */
router.get("/login", (req, res) => res.render("auth/login"));

router.get("/register", (req, res) => res.render("auth/register"));

router.get("/admin/login", (req, res) => res.render("auth/admin-login"));

router.get("/auth", (req, res) => res.render("auth/email"));

router.get('/agreement', (req, res) => res.render('auth/agreementPage'));

router.get("/logout", (req, res) => {
  console.log(req.session.user);
  req.session.destroy();
  res.redirect("/pages");
})

router.get('/agreement', (req, res) => res.render('auth/agreementPage'));

/**
 * 시험 관련 페이지
 */
router.get("/examList", (req, res) => res.render("exams/examList"));

router.get("/examList/examApply", (req, res) => res.render("exams/examApply"));

router.get("/examList/examApply/examCheck", (req, res) => {
  res.render("exams/examCheck");
});


/**
 * 응시 관련 페이지
 */

router.get('/examinee/login', (req,res)=> res.render('test/examineeLogin'));

router.get('/examTerms', (req, res) => res.render('test/examTerms'));

router.get('/test/page', (req, res) => res.render('test/test-page'));

router.get('/examAwait', (req,res)=> res.render('test/examAwait'));

router.get('/examinee/answerSheet', (req,res)=> res.render('test/examineeAnswerSheet'));

router.get('/verify', (req, res) => res.render('test/verify'))

export default router;
