// src/routes/files.js

import { Router } from "express";
import { getMyExamApplies } from "../../controllers/exams/get-my-exam-applies.js";
import { loadExamineeInfo } from "../../controllers/auth/load_ExamineeInfo.js";
import { pool } from "../../libs/mysql.js";


/**
 * 해당 라우터는 `/pages/*`로 접속
 */
const router = Router();


/**
 * 메인 페이지
 */
router.get("/", (req, res) => res.render("main/index"));

router.get("/my-page", async (req, res) => {
  const userInfo = await loadExamineeInfo(req,res)
  const finish_exam = await getMyExamApplies(req, res)
  console.log("/my-page : ", finish_exam)
  res.render("main/my-page", {userInfo:userInfo[0], finish_exam:finish_exam})
});

router.get("/infoMo", (req, res)=> res.render("main/my-pageModify"))

router.get("/deleteExam/:application_id", async (req,res)=>{
  console.log("나 여기 왔어",req.params.application_id)
  const aId = Number(req.params.application_id)
  await pool.query(`DELETE FROM examinee_exam_session WHERE application_id IN (?)`, [aId]);
  await pool.query(`DELETE FROM examinee_applies WHERE application_id IN (?)`, [aId]);
   
   
  console.log("나 쿼리문 지나서 데이터 지웠어 아이디는 ",application_id)
  
})


/**
 * 인증 관련 페이지
 */
router.get("/login", (req, res) => res.render("auth/login"));

router.get("/register", (req, res) => res.render("auth/register"));

router.get("/admin/login", (req, res) => res.render("auth/admin-login"));

router.get("/auth", (req, res) => res.render("auth/email"));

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
