import session from 'express-session';

import { config } from '../config/index.js';

/** @type {import('express-session').SessionOptions} */
const sessionOptions = {
  secret: String(config.SESSION_KEY),
  resave: false,
  saveUninitialized: false,
};

/** 
 * @param {number} maxAge
 * @returns {import('express-session').CookieOptions} 
 */
const cookieOptions = (maxAge) => ({
  secure: config.NODE_ENV === 'production',
  httpOnly: true,
  sameSite: 'lax',
  maxAge
});

/** @type {Record<'user' | 'admin', import('express-session').SessionOptions>} */
const roleSessionConfig = {
  user: { ...sessionOptions, cookie: cookieOptions(1000 * 60 * 60) },
  admin: { ...sessionOptions, rolling: true, cookie: cookieOptions(1000 * 60 * 60 * 3) }
}

export const userSession = session(roleSessionConfig.user);
export const adminSession = session(roleSessionConfig.admin);