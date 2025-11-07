import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

/**
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const insertExamApply = async (req, res) => {
  try {
    const { examId, userId, examCode } = req.body;

    const [rows] = await pool.query(
      `select count(*) AS 'count' from examinee_applies where exam_id = ?`,
      [examId]
    );

    const count = rows[0].count + 1;
    const candidateId = `${examCode}-${String(count).padStart(4, "0")}`;

    // 시험 신청 정보 insert
    await pool.query(
      `insert into examinee_applies (exam_id, user_id, candidate_id) values (?,?,?)`,
      [examId, userId, candidateId]
    );

    res.json({ success: true, candidateId });
  } catch (err) {
    logger.error(`Exam application error: ${err.message || err}`);
    res.status(500).json({ success: false, message: '서버 에러가 발생했습니다. 다시 시도해주세요.' })
  }
};
