import { parseISO, isAfter, compareAsc } from "date-fns";
import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

/**
 * 접수 중이거나 접수 예정인 시험들을 반환하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const getExamsController = async (req, res) => {
  try {
    /** @type {[ExamSession[]]} */
    const [rows] = await pool.query(
      `select 
        exam_id, 
        exam_name, 
        apply_start_date, 
        apply_end_date, 
        exam_start_time, 
        exam_end_time, 
        status 
      from exam_session`
    );

    const now = new Date();

    // 접수 종료일이 아직 안 지난 시험만 필터링
    const upcomingExams = rows
      .filter((exam) => isAfter(parseISO(exam.apply_end_date), now))
      .sort((a, b) =>
        compareAsc(parseISO(a.apply_start_date), parseISO(b.apply_start_date))
      );

    res.json({ success: true, data: upcomingExams });
  } catch (err) {
    logger.error("Get exams error", err);

    return res.status(500).json({
      success: false,
      message: "서버 오류가 발생했습니다.",
    });
  }
};
