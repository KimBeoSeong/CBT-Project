import { Router } from "express";

<<<<<<< HEAD
// 페이지 렌더링 전용 라우터
import fileRouter from './files.js';
=======
import fileRouter from './file.js';
>>>>>>> origin/feature/timeRegister

export const router = Router();

router.get("/", (req, res) => {
  res.json({
    name: "cbt-api",
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

<<<<<<< HEAD
router.use('/pages', fileRouter);
=======
router.post('/examRegister', (req, res) => {
  console.log(req.body);
  res.json({ message: '요청을 받았음' });
});

router.use('/pages', fileRouter);


>>>>>>> origin/feature/timeRegister
