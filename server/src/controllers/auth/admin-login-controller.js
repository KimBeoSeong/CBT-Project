import { setAdminSession } from '../../libs/express-session.js';

const ADMIN_DB_MOCK = [
  { id: "111", password: "111" },
  { id: "222", password: "222" },
];

/**
 * 관리자 로그인 요청을 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const adminLoginController = (req, res) => {
  const { id, password } = req.body;

  const found = ADMIN_DB_MOCK.find(
    (data) => data.id === id && data.password === password
  );

  if (!found) {
    return res.json({
      success: false,
      message: "아이디나 비밀번호가 일치하지 않습니다.",
    });
  }

  req.session.user = { id, role: "admin", loginAt: new Date() };
  setAdminSession(req);

  res.json({ success: true, message: "관리자 로그인 성공", id });
};
