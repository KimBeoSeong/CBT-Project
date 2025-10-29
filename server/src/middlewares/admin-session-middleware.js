import { setAdminSession } from "../libs/express-session.js";

/**
 * 관리자의 세션이 존재하는 지 검증하는 미들웨어
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export const adminSessionMiddleware = (req, res, next) => {
  const user = req.session?.user;

  if (!user || user.role !== "admin") {
    return res.redirect("/pages/admin/login");
  }

  setAdminSession(req);
  next();
};
