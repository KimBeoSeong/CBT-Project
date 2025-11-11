import { pool } from '../../libs/mysql.js'

/**
 * @param {import('express').Request}
 * @param {import('express').Response}
 */
export const pullingAllTest = async (req, res) => {
  try {
   const [sessions] = await pool.query(/* sql */ `
    SELECT 
      *,
      CASE
        WHEN NOW() < exam_start_time THEN 'waiting'
        WHEN NOW() BETWEEN exam_start_time AND exam_end_time THEN 'progress'
        ELSE 'ended'
      END AS status
    FROM exam_session
    ORDER BY exam_start_time DESC
    LIMIT 10;
  `);

    res.status(200).json({ data: sessions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '서버 에러 발생' });
  }
}