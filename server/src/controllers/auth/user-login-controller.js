import { setUserSession } from '../../libs/express-session.js';

const USER_DB_MOCK = [
  { id: "111", password: "111" },
  { id: "222", password: "222" },
];

/**
 * 회원들의 로그인 요청을 담당하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const userLoginController = (req, res) => {
  try {
    const { id, password } = req.body;

    const found = USER_DB_MOCK.find(
      (data) => data.id === id && data.password === password
    );

    if (!found) {
      return res.status(401).json({ success: false, message: "일치하는 정보가 없음" });
    }

    req.session.user = { id, role: 'student', loginAt: new Date() };
    setUserSession(req);

    res.status(200).json({ success: true, message: "응답 잘 받음" });
  } catch (err) {
    res.status(500).json({ success: false, message: "서버 문제" });
  }
};
