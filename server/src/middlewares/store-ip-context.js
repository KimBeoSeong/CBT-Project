/**
 * @file store-ip-context.js
 * 세션의 user.role이 'member'인 경우에만 클라이언트 IP를 req.context에 저장하는 미들웨어
 */

import requestIp from "request-ip";

/**
 * IP 저장 미들웨어
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export function storeIpContext(req, res, next) {
  try {
    const user = req.session?.user;

    if (!req.context) {
      req.context = new Map();
    }

    if (!user || user.role !== "member") return next();

    const forwarded =
      req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
      requestIp.getClientIp(req) ||
      req.ip ||
      "unknown";

    // IPv6 localhost (::1) → IPv4 localhost (127.0.0.1)
    const normalizedIp =
      forwarded === "::1" || forwarded === "0:0:0:0:0:0:0:1"
        ? "127.0.0.1"
        : forwarded;

    req.context.set("ip-address", normalizedIp);
    
    next();
  } catch (err) {
    console.error("❌ storeIpContext middleware error:", err);
    next();
  }
}
