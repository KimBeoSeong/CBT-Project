import session from "express-session";
import { config } from "../config/index.js";

/** @type {import('express-session').SessionOptions} */
const sessionOptions = {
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

/** @param {import('express').Request} req */
export const setAdminSession = (req) => {
  req.session.cookie.maxAge = 1000 * 60 * 60 * 3;
  req.session.touch();
};

/** @param {import('express').Request} req */
export const setUserSession = (req) => {
  req.session.cookie.maxAge = 1000 * 60 * 60;
};
