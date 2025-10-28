import { Router } from "express";

const router = Router();

router.get('/login', (req, res) => {
    res.render('login');
});

router.get('/examConfig', (req, res) => {
    res.render('examConfigViews');
});

export default router;