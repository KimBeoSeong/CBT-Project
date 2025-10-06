/**
 * Node modules
 */
import jwt from "jsonwebtoken";
import { config } from "../config/index.js";

/**
 * @typedef {Object} AuthPayload
 * @property {string} id
 * @property {string} role
 */

/**
 * @param {AuthPayload} payload
 * @returns {string}
 */
export const generateToken = (payload) => {
  const now = Date.now();
  const expiresInMs = config.CBT_END_TIME.getTime() - now;

  if (expiresInMs <= 0) throw new Error("CBT가 종료되었습니다.");

  const expiresInSec = Math.floor(expiresInMs / 1000);

  return jwt.sign(payload, config.JWT_SECRET, {
    expiresIn: expiresInSec,
    issuer: "cbtModerator",
  });
};
