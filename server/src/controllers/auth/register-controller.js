import bcrypt from "bcrypt";
import { logger } from "../../libs/winston.js";
import { pool } from "../../libs/mysql.js";

/**
 * 회원 정보를 DB에 저장하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res
 */
export const registerController = async (req, res) => {
  try {
    const { id, password, email, username } = req.body;

    if (![id, password, email, username].every(Boolean)) {
      return res.status(400).json({
        success: false,
        message: "입력값 누락됨. 다시 확인 바랍니다.",
      });
    }

    /** @type {[ExamineeUser[]]} */
    const [rows] = await pool.query(
      `select id, email from examinee_user where id = ? or email = ?`,
      [id, email]
    );

    if (rows.length > 0) {
      return res.status(401).json({
        success: false,
        message: '중복되는 이메일이나 아이디가 있습니다.'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await pool.query(
      `insert into examinee_user (id, password_hash, email, username) 
      values (?, ?, ?, ?)`,
      [id, hashedPassword, email, username],
    );

    req.session.email = '';

    res.status(200).json({ success: true, message: '회원 등록 성공함' });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ success: false, message: '서버 오류 발생' });
  }
};
