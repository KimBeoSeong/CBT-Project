/**
 * Node modules
 */
import { Router } from "express";

/**
 * Custom modules
 */
import { login } from "../controllers/auth/login.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/health", (req, res) => {
  res.json({
    name: "cbt-api",
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

router.post("/login", login);

router.use("/exam", authMiddleware);

export { router };
