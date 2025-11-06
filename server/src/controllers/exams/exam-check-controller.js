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
    const { examId, examCode } = req.body;

    const userId = req.session?.user?.userId;
    const role = req.session?.user?.role;

    if (role !== 'member') {
      res.json({ success: true, message: '신청할 수 있는 권한이 없습니다.' });
    }

    const [rows] = await pool.query(
      `select count(*) AS 'count' from examinee_applies where exam_id = ?`,
      [examId]
    );

    const count = rows[0].count + 1;
    const candidateId = `${examCode}-${String(count).padStart(4, "0")}`;

    // 시험 신청 정보 insert
    const [result] = await pool.query(
      `insert into examinee_applies (exam_id, user_id, candidate_id) values (?,?,?)`,
      [examId, userId, candidateId]
    );

    await pool.query(
      `insert into exam_status (exam_id, user_id, application_id) values (?, ?, ?)`,
      [examId, userId, result.insertId]
    );

    res.json({ success: true, candidateId });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      // 중복 시 재시도 또는 에러 반환
      return res.status(409).json({
        success: false,
        message: "이미 신청된 사용자입니다.",
      });
    }

    logger.error(`Exam application error: ${err.message}`);
    res
      .status(500)
      .json({ success: false, message: "서버 에러가 발생했습니다." });
  }
};
