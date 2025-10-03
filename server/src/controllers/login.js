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

    const query = "select * from users where student_code = ? and birthday = ?";
    const [row] = await dbPool.query(query, [studentCode, birthday]);

    if (row.length === 0) {
      return res.status(401).json({
        message: "수험번호 및 생년월일이 맞는 지 다시 확인해주세요.",
      });
    }

    const { student_id } = row[0];

    const token = createToken(student_id);

    res.json({ message: "로그인 성공", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "서버 오류가 발생했습니다." });
  }
};
