import { normalizeIp } from '../utils/nomalize-ip.js';

/**
 * 수험생이 문항 이동할 때마다 IP 기록
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export function storeIpContext(req, res, next) {
  try {
    const candidateId = req.session?.candidateId;
    if (!candidateId) return next();

    const forwarded = (
      req.headers["x-forwarded-for"] || req.connection.remoteAddress
    )
      ?.split(",")[0]
      ?.trim();

    const ip = forwarded || req.ip || "unknown";
    const normalizedIp = normalizeIp(ip);

    req.ipAddress = normalizedIp;

    next();
  } catch (err) {
    console.error("❌ storeIpContext error:", err);
    next();
  }
}
