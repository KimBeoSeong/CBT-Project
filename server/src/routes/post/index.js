import { Router } from "express";

// 컨트롤러
import { examListController } from "../../controllers/post/exam-list-controller.js"
import { examApplyController } from "../../controllers/post/exam-apply-controller.js";
import { examCheckController } from "../../controllers/post/exam-check-controller.js";

const router = Router();

router.post('/examList', examListController);

router.post('/examApply', examApplyController);

router.post('/examCheck', examCheckController);

export default router;