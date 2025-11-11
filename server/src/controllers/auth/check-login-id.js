import { pool } from "../../libs/mysql.js";

/**
 * 중복되는 아이디를 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const checkLoginId = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: '아이디를 입력해주세요'
      });
    }

    const [rows] = await pool.query(
      /* sql */ `select * from examinee_user where id = ?`,
      [id]
    );

    if (rows.length > 0) {
      return res
        .status(400)
        .json({ success: false, message: "이미 존재하는 아이디입니다." });
    }

    res
      .status(200)
      .json({ success: true, message: "사용할 수 있는 아이디입니다." });
  } catch (err) {
    logger.error("Failed to check duplicated id: ", err);
    res.status(500).json({ success: false, message: "서버 에러 발생" });
  }
};