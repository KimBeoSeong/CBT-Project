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


    console.log(rows.map(e => [e.exam_name, e.apply_start_date, typeof e.apply_start_date]));


    const now = new Date();

    // 앞으로 시작하는(예정된) 시험만 필터링: exam_start_time 기준
    const limit = Number(req.query.limit) || null;

    const upcomingExams = rows
      .filter((exam) => exam.apply_start_date && isAfter(exam.apply_start_date, now))
      .sort((a, b) => compareAsc(a.apply_start_date, b.apply_start_date))
      .slice(0, 5);

    const limited = limit ? upcomingExams.slice(0, limit) : upcomingExams;

    res.json({ success: true, data: limited });



  } catch (err) {
    logger.error("Get exams error", err);

    return res.status(500).json({
      success: false,
      message: "서버 오류가 발생했습니다.",
    });
  }
};
