import bcrypt from "bcrypt";
import { pool } from "../../libs/mysql.js";
import { setUserSession } from "../../libs/express-session.js";
import { logger } from "../../libs/winston.js";

/**
 * 회원 로그인 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const userLoginController = async (req, res) => {
  try {
    const { id, password } = req.body;

    // ✅ 1. 입력값 검증
    if (!id || !password) {
      return res.status(400).json({
        success: false,
        message: "아이디와 비밀번호를 모두 입력하세요.",
      });
    }

    // ✅ 2. 회원 조회
    /** @type {[ExamineeUser[]]} */
    const [rows] = await pool.query(
      "SELECT id, password_hash, role, email, username FROM examinee_user WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res
        .status(401)
        .json({ success: false, message: "일치하는 정보가 없습니다." });
    }

    const { password_hash, role, email, username } = rows[0];

    const isMatch = await bcrypt.compare(password, password_hash);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "일치하는 정보가 없습니다." });
    }

    req.session.user = {
      id,
      role,
      email,
      username,
      loginAt: new Date(),
    };

    setUserSession(req);

    return res.status(200).json({
      success: true,
      message: "로그인 성공",
      user: { id, role, email, username },
    });
  } catch (err) {
    logger.error("userLoginController:", err);
    return res
      .status(500)
      .json({ success: false, message: "서버 오류가 발생했습니다." });
  }
};
