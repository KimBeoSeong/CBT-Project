import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

/**
 * 수험생의 수험번호를 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const verifyCode = async (req, res) => {
  try {
    const { candidateId } = req.body;

    const userId = req.session?.user?.userId;

    if (!userId || !candidateId) {
      return res.status(401).json({ success: false, message: "인증 실패함" });
    }

    /** @type {[ExamineeApplies[]]} */
    const [applies] = await pool.query(
      /* sql */
      `select exam_id from where user_id = ? and candidate_id = ?`,
      [userId, candidateId]
    );

    if (applies.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "신청한 시험이 없음" });
    }

    const { exam_id } = applies[0];

    /** @type {[ExamSession[]]} */
    const [exams] = await pool.query(
      /* sql */
      `select exam_type, exam_name, exam_code, exam_start_time, exam_end_time 
        where exam_id = ?`,
      [exam_id]
    );

    if (exams.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "존재하는 시험이 없음" });
    }

    const examSession = exams[0];

    res
      .status(200)
      .json({ success: true, message: "시험 요청 성공", data: examSession });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ success: false, message: "서버 에러 발생" });
  }
};