import { Router } from "express";

const router = Router();

router.get("/login", (req, res) => {
  res.render("login");
});

router.get("/join", (req, res) => {
  res.render("join");
});

router.get("/information", (req, res) => {
  res.render("information");
});

router.get("/register", (req, res) => {
  res.render("register");
});

router.get("/admin/login", (req, res) => {
  res.render("admin-login");
});

router.get("/auth", (req, res) => {
  res.render("auth");
});

router.get('/examConfig', (req, res) => {
  res.render('examConfigViews');
});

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
