import { Router } from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const router = Router();

router.get('/', (req, res) => {
  res.render('admin');
});

export default router;