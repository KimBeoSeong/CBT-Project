import { pool } from "../../libs/mysql.js";

export const getExamineeSession = async (examId) => {
  const [rows] = await pool.query(/* sql */`
    SELECT
      es.session_id,
      ea.user_id,
      ea.candidate_id,
      eu.username,
      es.test_status,
      es.progress,
      es.logged_in_at,
      es.ip_address,
      CASE
        WHEN es.test_status = 'banned' THEN 'banned'
        WHEN es.is_suspicious = 1 THEN 'suspicious'
        ELSE 'normal'
      END AS category
    FROM examinee_applies AS ea
    JOIN examinee_user AS eu 
      ON ea.user_id = eu.user_id
    LEFT JOIN exam_status AS es 
      ON ea.exam_id = es.exam_id 
      AND ea.user_id = es.user_id
    WHERE ea.exam_id = ?
    ORDER BY es.logged_in_at DESC;
  `, [examId]);

  return rows;
}