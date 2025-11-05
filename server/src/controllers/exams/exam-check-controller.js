import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

export const examCheckController = async (req, res) => {
  const examId = req.query.examNo;
  const userId = req.session.user.id;

  // 시험 정보
  const [examInfo] = await pool.query(
    `select * from exam_session where exam_id = ?`,
    [examId]
  );

  // 수험자 정보
  const [examinee] = await pool.query(
    `select * from examinee_user where id = ?`,
    [userId]
  );

  // datetime 형태 포맷
  examInfo[0].apply_start_date = formatDate(
    new Date(examInfo[0].apply_start_date),
    "yyyy-MM-dd HH:mm"
  );
  examInfo[0].apply_end_date = formatDate(
    new Date(examInfo[0].apply_end_date),
    "yyyy-MM-dd HH:mm"
  );
  examInfo[0].exam_start_time = formatDate(
    new Date(examInfo[0].exam_start_time),
    "yyyy-MM-dd HH:mm"
  );
  examInfo[0].exam_end_time = formatDate(
    new Date(examInfo[0].exam_end_time),
    "yyyy-MM-dd HH:mm"
  );

  res.json({ examInfo: examInfo[0], examineeInfo: examinee[0] });
};

/**
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const applyCompleteController = async (req, res) => {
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
