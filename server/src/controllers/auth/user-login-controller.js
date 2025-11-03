import bcrypt from 'bcrypt';

import { pool } from "../../libs/mysql.js";
import { setUserSession } from "../../libs/express-session.js";

/**
 * 회원들의 로그인 요청을 담당하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const userLoginController = async (req, res) => {
  try {
    const { id, password } = req.body;

    const [rows] = await pool.query("select * from examinee_user where id = ?", [id]);

    if (rows.length === 0) {
      return res
        .status(401)
        .json({ success: false, message: "일치하는 정보가 없음" });
    }

    const isMatch = await bcrypt.compare(password, rows[0].password_hash);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "일치하는 정보가 없음" });
    }

    req.session.user = { id, role: "student", loginAt: new Date() };
    setUserSession(req);

    res.status(200).json({ success: true, message: "응답 잘 받음" });
  } catch (err) {
    res.status(500).json({ success: false, message: "서버 문제" });
  }
};
