import bcrypt from "bcrypt";

import { setAdminSession } from "../../libs/express-session.js";
import { pool } from "../../libs/mysql.js";

/**
 * 관리자 로그인 요청을 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const adminLoginController = async (req, res) => {
  const { id, password } = req.body;

  /** @type {[Admin[]]} */
  const [rows] = await pool.query("select * from admin where id = ?", [id]);

  if (rows.length === 0) {
    return res.json({
      success: false,
      message: "아이디나 비밀번호가 일치하지 않습니다.",
    });
  }

  const { password_hash, role } = rows[0];

  const match = await bcrypt.compare(password, password_hash);
  if (!match) {
    console.error('해시 비교 불가');
    return res.json({
      success: false,
      message: "아이디나 비밀번호가 일치하지 않습니다.",
    });
  }

  req.session.user = { id, role, loginAt: new Date() };
  await setAdminSession(req);

  res.json({ success: true, message: "관리자 로그인 성공", id, role });
};
