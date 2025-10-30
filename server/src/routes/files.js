import { Router } from "express";

/**
 * 해당 라우터는 `/pages/*`로 접속
 */

const router = Router();

router.get("/", (req, res) => res.render("index"));

router.get("/login", (req, res) => res.render("login"));

router.get("/register", (req, res) => res.render("register"));

router.get("/admin/login", (req, res) => res.render("admin-login"));

router.get("/auth", (req, res) => res.render("auth"));

router.get("/examConfig", (req, res) => res.render("examConfigViews"));

router.get("/my-page", (req, res) => res.render("my-page"));




router.get('/examList', (req, res) => {
  res.render('examList');
});

router.get('/examList/examApply', (req, res) => {
  res.render('examApply');
});

router.get('/examList/examApply/examCheck', (req, res) => {
  res.render('examCheck');
});


export default router;
