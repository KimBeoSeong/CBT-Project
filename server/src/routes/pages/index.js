// src/routes/files.js

import { Router } from "express";
import { loadExamineeInfo } from "../../controllers/auth/load_ExamineeInfo.js";
import { getMyExamApplies } from "../../controllers/exams/get-my-exam-applies.js";
import { getExamsController } from "../../controllers/exams/get-exams-controller.js";
import { getAllExams } from "../../controllers/exams/get-all-exams.js";
import { getExamApply } from "../../controllers/exams/get-exam-apply.js";
import { verifySession } from "../../controllers/auth/verify-session.js";
import { getExamCheck } from "../../controllers/exams/get-exam-check.js";
import { deleteAppliedExam } from "../../controllers/exams/delete-applied-exam.js";
import { verifyBanned } from "../../controllers/auth/verify-banned.js";

/**
 * 해당 라우터는 `/pages/*`로 접속
 */
const router = Router();


/**
 * 메인 페이지
 */
router.get("/", getExamsController);

router.get("/my-page", async (req, res) => {
  const userInfo = await loadExamineeInfo(req, res)
  const finish_exam = await getMyExamApplies(req, res)
  console.log("/my-page : ", finish_exam)
  res.render("main/my-page", {userInfo:userInfo[0], finish_exam:finish_exam})
});


router.get("/infoMo", (req, res)=> res.render("main/my-pageModify"))


router.post("/delete-apply", deleteAppliedExam);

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
router.get("/exam-list", getAllExams);

router.get("/exam-list/exam-apply", verifySession, verifyBanned, getExamApply);

router.get("/exam-list/exam-apply/exam-check", verifySession, verifyBanned, getExamCheck);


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
