import { Router } from "express";

import fileRouter from './file.js';

export const router = Router();

router.get("/", (req, res) => {
  res.json({
    name: "cbt-api",
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

router.post('/examRegister', (req, res) => {
  console.log(req.body);
  res.json({ message: '요청을 받았음' });
});

router.use('/pages', fileRouter);


