import { pool } from "../../libs/mysql.js";

/**
 * 시험 세션 목록 조회 (검색어 포함)
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const pullingAllTest = async (req, res) => {
  try {
    const keyword = req.query.q?.trim() ?? ""; // 예: /admin/get-test?q=2025
    const sql = /* sql */`
      SELECT 
        *,
        CASE
          WHEN NOW() < exam_start_time THEN 'waiting'
          WHEN NOW() BETWEEN exam_start_time AND exam_end_time THEN 'progress'
          ELSE 'ended'
        END AS status
      FROM exam_session
      ${keyword ? "WHERE exam_code LIKE CONCAT('%', ?, '%') OR exam_name LIKE CONCAT('%', ?, '%')" : ""}
      ORDER BY exam_start_time DESC;
    `;

    const [sessions] = await pool.query(sql, keyword ? [keyword, keyword] : []);

    res.status(200).json({ data: sessions });
  } catch (err) {
    console.error("pullingAllTest Error:", err);
    res.status(500).json({ message: "서버 에러 발생" });
  }
};
