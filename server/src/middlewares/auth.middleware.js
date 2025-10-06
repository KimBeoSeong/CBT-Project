/**
 * Node modules
 */
import jwt, { TokenExpiredError } from "jsonwebtoken";

/**
 * Custom modules
 */
import { config } from "../config/index.js";
import { logger } from "../lib/winston.js";
import { errorMessage } from "../data/error-message.js";

const TOKEN_PREFIX = "Bearer";

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export const authMiddleware = (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || typeof auth !== "string") {
      return res.status(401).json({ message: errorMessage.AUTH_ERROR });
    }

    const token = auth.includes(TOKEN_PREFIX)
      ? auth.split(TOKEN_PREFIX)[1].trim()
      : auth.trim();

    const decoded = jwt.verify(token, config.JWT_SECRET);

    if (!decoded || !decoded.id || !decoded.role) {
      return res.status(403).json({ message: errorMessage.AUTH_ERROR });
    }

    req.user = {
      id: decoded.id,
      role: decoded.role,
      examId: decoded.examId ?? null,
    };

    next();
  } catch (err) {
    if (err instanceof TokenExpiredError) {
      logger.warn("Token expired", err.message);
      return res.status(403).json({ message: errorMessage.EXPIRED });
    }

    if (err instanceof Error) {
      logger.error("Authentication error", err.message);
      return res.status(403).json({ message: errorMessage.AUTH_ERROR });
    }

    return res.status(500).json({ message: errorMessage.SERVER_ERROR });
  }
};
