import { pool } from '../../libs/mysql.js'

/**
 * @param {import('express').Request}
 * @param {import('express').Response}
 */
export const pullingAllTest = async (req, res) => {
  try {
    const [actives] = await pool.query(/* sql */`
      select * from exam_session 
    `);

    res.status(200).json({ data: actives });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '서버 에러 발생' });
  }
}