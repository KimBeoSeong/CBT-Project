import { Router } from "express";

// 페이지 렌더링 전용 라우터
import fileRouter from './files.js';

export const router = Router();

router.get("/", (req, res) => {
  res.json({
    name: "cbt-api",
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

router.use('/pages', fileRouter);