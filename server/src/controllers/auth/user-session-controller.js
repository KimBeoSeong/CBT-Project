/**
 * 회원 세션 검증 미들웨어
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const userSessionController = (req, res) => {
  const user = req.session.user;

  return res.json({
    isLoggedIn: user && user.role === "member" ? true : false,
    user: user && user.role === "member" ? user : undefined
  });
};
