import { Router } from "express";

import fileRouter from './files.js';

export const router = Router();

router.get("/health", (req, res) => {
  res.json({
    name: "cbt-api",
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

router.use('/pages', fileRouter);