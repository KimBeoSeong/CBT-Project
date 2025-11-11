import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

/**
 * 해당 시험의 이름을 가져오는 서비스
 * @param {string} examId - 시험 고유 번호
 */
export const getExamInfo = async (examId) => {
  try {
    const [exams] = await pool.query(
      /* sql */ `
    SELECT 
      exam_name, 
      exam_start_time, 
      exam_end_time
    FROM exam_session
    WHERE exam_id = ?
  `,
      [examId]
    );

    const { exam_name, exam_start_time, exam_end_time } = exams[0];

    return { 
      examName: exam_name,
      examStartTime: exam_start_time,
      examEndTime: exam_end_time, 
    };
  } catch (err) {
    console.error("getExamInfo error: ", err);
    logger.error(`Failed to get exam info: ${err.message}`);
  }
};
