/**
 * 회원 세션 검증 미들웨어
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const userSessionController = (req, res) => {
  const user = req.session.user;

  console.log(user);

  return res.json({
    isLoggedIn: user && user.role === "student" ? true : false,
    user: user && user.role === "student" ? user : undefined
  });
};
