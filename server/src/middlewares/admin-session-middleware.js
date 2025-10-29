/**
 * 관리자의 세션이 존재하는 지 검증하는 미들웨어
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 * @param {import('express').NextFunction} next 
 */
export const adminSessionMiddleware = (req, res, next) => {
  const user = req.session?.user;

  console.log('미들웨어 통과');

  if (!user || user.role !== 'admin') {
    return res.redirect('/pages/admin/login');
  }

  next();
};