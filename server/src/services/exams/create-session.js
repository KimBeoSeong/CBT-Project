import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";
import { createExamCode } from "../../utils/index.js";

/**
 * 시험 정보를 만드는 서비스 레이어
 * @param {Omit<ExamSession, 'exam_id' | 'exam_code' | 'status'>} session\
 * @returns {Promise<number>} 새로 생성된 sessionId
 */
export const createSession = async (session) => {
  try {
    const {
      subject_type,
      exam_name,
      apply_start_date,
      apply_end_date,
      exam_start_time,
      exam_end_time,
    } = session;

    const exam_code = createExamCode();

    const [result] = await pool.query(
      /* sql */ `
      insert into exam_session (
        subject_type,
        exam_name,
        exam_code,
        apply_start_date, 
        apply_end_date,
        exam_start_time, 
        exam_end_time
      ) values (?, ?, ?, ?, ?, ?, ?)
    `,
      [
        subject_type,
        exam_name,
        exam_code,
        apply_start_date,
        apply_end_date,
        exam_start_time,
        exam_end_time,
      ]
    );

    logger.info(
      `시험 세션 생성 완료: id=${result.insertId}, name=${exam_name}`
    );
    return result.insertId;
  } catch (err) {
    console.error(err);
    logger.error("❌ 시험 세션 생성 실패:", err.message);
    throw new Error("서버 오류로 시험 세션 생성에 실패했습니다.");
  }
};