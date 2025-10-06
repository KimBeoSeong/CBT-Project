/**
 * Custom modulesh
 */
import { loginStudent } from "../../services/auth/login-student.js";

/**
 * @typedef {Object} AuthStudent
 * @property {string} [studentCode]
 * @property {string} [birthday]
 */

/**
 * Login controller
 * @param {import('express').Request<{}, {}, AuthStudent>} req
 * @param {import('express').Response} res
 */
export const login = async (req, res) => {
  try {
    const { studentCode, birthday } = req.body;
    const result = await loginStudent({ studentCode, birthday });

    res.json(result);
  } catch (err) {
    if (err instanceof Error) {
      res.status(401).json({ message: err.message });
    }

    res.status(500).json({ message: "서버 오류가 발생했습니다." });
  }
};
