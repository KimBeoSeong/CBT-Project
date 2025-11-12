import session from "express-session";
import connectRedis from "connect-redis";
import { config } from "../config/index.js";
import { redis } from "./redis.js";

const RedisStore = connectRedis(session);

/** @type {import('express-session').SessionOptions} */
const sessionOptions = {
  store: new RedisStore({ client: redis, prefix: "session:" }),
  secret: String(config.SESSION_KEY),
  resave: false,
  saveUninitialized: false,
};

/** @type {import('express-session').CookieOptions} */
const cookieOptions = {
  secure: config.NODE_ENV === "production",
  httpOnly: true,
  sameSite: "lax",
  maxAge: 1000 * 60 * 30, // 기본 30분
};

export const sessionMiddleware = session({
  cookie: cookieOptions,
  ...sessionOptions,
});

/**
 * 세션 유효시간을 3시간으로 설정하고 즉시 저장
 * @param {import('express').Request} req
 */
export const setAdminSession = async (req) => {
  req.session.cookie.maxAge = 1000 * 60 * 60 * 3; // 3시간

  return new Promise((resolve, reject) => {
    req.session.save((err) => {
      if (err) {
        console.error("세션 저장 실패:", err);
        reject(err);
      } else {
        resolve();
      }
    });
  });
};

/** @param {import('express').Request} req */
export const setUserSession = (req) => {
  req.session.cookie.maxAge = 1000 * 60 * 60;
};

/** @param {import('express').Request} req */
export const setTestSession = (req) => {
  req.session.cookie.maxAge = 1000 * 60 * 60 * 2; // 2시간
};

/** @param {import('express').Request} req */
export const destroySession = async (req) => {
  await new Promise((resolve, reject) => {
    req.session.destroy((err) => {
      if (err) reject(err);
      else resolve();
    })
  });
}
