import { Router } from "express";
import { getExamsController } from "../../controllers/exams/get-exams-controller.js";

/**
 * 해당 라우터는 `/exams/*`로 접속
 */

const router = Router();

router.get('/', getExamsController);

export default router;