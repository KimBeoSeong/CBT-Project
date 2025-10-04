/**
 * Node modules
 */
import bcrypt from "bcrypt";

/**
 * Custom modules
 */
import { createToken } from "../lib/jwt.js";
import { dbPool } from "../lib/mysql.js";

/**
 * @typedef {Object} AuthStudent
 * @property {string} [studentCode]
 * @property {string} [birthday]
 */

/**
 * @param {import('express').Request<{}, {}, AuthStudent>} req
 * @param {import('express').Response} res
 */
export const login = async (req, res) => {
  try {
    const { studentCode, birthday } = req.body;

    if (!studentCode || !birthday) {
      return res.status(401).json({
        message: "수험번호 및 생년월일을 입력해주세요.",
      });
    }

    const query = "select * from users where student_code = ?";
    const [rows] = await dbPool.query(query, [studentCode]);

    if (rows.length === 0) {
      return res.status(401).json({
        message: "수험번호 및 생년월일이 맞는 지 다시 확인해주세요.",
      });
    }

    const { student_id, birthday: hasedBirthday, role } = rows[0];

    const isMatch = await bcrypt.compare(birthday, hasedBirthday);
    if (!isMatch) {
      return res.status(401).json({
        message: "수험번호 및 생년월일이 맞는 지 다시 확인해주세요.",
      });
    }

    if (role !== 'student') {
      return res.status(401).json({
        message: "권한 오류입니다. 나중에 다시 시도해주세요.",
      });
    }

    const token = createToken(student_id);

    res.json({ message: "로그인 성공", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "서버 오류가 발생했습니다." });
  }
};
