/**
 * Node modules
 */
import jwt from "jsonwebtoken";
import { config } from "../config/index.js";

/**
 * @param {string} userId
 * @returns {string}
 */
export const createToken = (userId) => {
  const now = Date.now();
  const expiresInMs = config.CBT_END_TIME.getTime() - now;

  if (expiresInMs <= 0) throw new Error("CBT가 종료되었습니다.");

  const expiresInSec = Math.floor(expiresInMs / 1000);

  getUserId();

  return jwt.sign({ userId }, config.JWT_SECRET, {
    expiresIn: expiresInSec,
    issuer: "cbtModerator",
  });
};
