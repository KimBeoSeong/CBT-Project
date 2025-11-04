import { pool } from "../../libs/mysql.js";

export const getExamineeSession = async (examId) => {
  const [rows] = await pool.query(/* sql */`
    SELECT 
      ea.user_id,
      ea.candidate_id,
      eu.username,
      es.test_status,
      es.progress,
      es.logged_in_at,
      es.ip_address
    FROM examinee_applies AS ea
    JOIN examinee_user AS eu 
      ON ea.user_id = eu.user_id
    LEFT JOIN examinee_status AS es 
      ON ea.exam_id = es.exam_id 
      AND ea.user_id = es.user_id
    WHERE ea.exam_id = ?
    ORDER BY es.logged_in_at DESC;
  `, [examId]);

  return rows;
}