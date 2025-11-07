import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";
import { attachExamStatusLabels } from "../../services/exams/exam-status.js";

export const getAllExams = async (req, res) => {
  try {
    const [rows] = await pool.query(/* sql */ `
      SELECT 
        exam_id, 
        exam_name, 
        subject_type,
        apply_start_date, 
        apply_end_date, 
        exam_start_time, 
        exam_end_time
      FROM exam_session
      ORDER BY apply_start_date ASC
    `);

    const exams = attachExamStatusLabels(rows);
    const user = req.session?.user || null;

    res.render("exams/exam-list", { exams, user });
  } catch (err) {
    logger.error("Get exams error", err);
    res.status(500).render("error", { message: "서버 오류가 발생했습니다." });
  }
};
