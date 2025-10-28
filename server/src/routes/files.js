import { Router } from 'express';

const router = Router();

router.get('/login', (req, res) => {
    res.render('login');
})

router.get('/join', (req, res) => {
    res.render('join');
})

router.get('/information', (req, res) => {
    res.render('information');
})

router.get('/register', (req, res) => {
    res.render('register');
});

export default router;