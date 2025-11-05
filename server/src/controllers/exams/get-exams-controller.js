import { isAfter, isBefore, isWithinInterval, compareAsc } from "date-fns";
import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

export const getExamsController = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        exam_id, 
        exam_name, 
        apply_start_date, 
        apply_end_date, 
        exam_start_time, 
        exam_end_time, 
        status 
      FROM exam_session
      ORDER BY apply_start_date ASC
    `);

    const now = new Date();

    const filtered = rows.filter((exam) => {
      if (!exam.apply_start_date || !exam.apply_end_date) return false;

      const start = new Date(exam.apply_start_date);
      const end = new Date(exam.apply_end_date);

      const isOngoing = isWithinInterval(now, { start, end });
      const isUpcoming = isBefore(now, start);

      return isOngoing || isUpcoming;
    });

    const upcomingExams = filtered
      .sort((a, b) =>
        compareAsc(new Date(a.apply_start_date), new Date(b.apply_start_date))
      )
      .slice(0, 5);

    res.render('main/index', { success: true, data: upcomingExams });
  } catch (err) {
    logger.error("Get exams error", err);
    res.status(500).render("error", {
      message: "서버 오류가 발생했습니다.",
    });
  }
};
