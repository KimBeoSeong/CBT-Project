import { pool } from "../../libs/mysql.js";

export const loadExamineeInfo = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT username, status FROM examinee_user"
    );
    res.json(rows);
  } catch (err) {
    console.error("DB 조회 오류:", err);
    res.status(500).json({ error: "데이터 조회 실패" });
  }
};