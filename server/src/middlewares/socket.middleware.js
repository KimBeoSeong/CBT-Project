/**
 * Node modules
 */
import jwt from "jsonwebtoken";

/**
 * Custom modules
 */
import { config } from "../config/index.js";

/**
 *
 * @param {import('socket.io').Socket} socket
 * @param {import('express').NextFunction} next
 */
export const socketMiddleware = (socket, next) => {
  try {
    const token =
      socket.handshake.auth.token || socket.handshake.headers.authorization;

    if (!token || typeof token !== "string")
      return next(new Error("잘못된 인증 요청입니다. 다시 시도해주세요."));

    const now = new Date();
    if (now.getTime() > config.CBT_END_TIME.getTime())
      return next(new Error("시험 응시 기간 만료입니다."));

    const parsedToken = token.startsWith("Bearer ") ? token.slice(7) : token;

    const decoded = jwt.verify(parsedToken, config.JWT_SECRET);
    socket.user = decoded.id;

    next();
  } catch (err) {
    logger.error("Socket auth error:", err.message);
    next(new Error("인증 실패"));
  }
};
