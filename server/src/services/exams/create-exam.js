import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

/**
 * 시험 문제를 등록하는 서비스
 * @param {number} sessionId
 * @param {number[]} bankIds 
 */
export const createExam = async (sessionId, bankIds) => {
  try {
    if (!sessionId || !bankIds || !Array.isArray(bankIds)) {
      throw new Error('시험 등록 실패');
    }

    await pool.query(/* sql */`
      insert into exam_questions (exam_id, bank_ids)
        values (?, ?)`,
      [sessionId, JSON.stringify(bankIds)]
    );
  } catch (err) {
    if (err instanceof Error) {
      logger.error('Failed to create exam', err);
      throw err;
    }

    throw new Error('서버 에러로 인한 시험 등록 실패');
  }
}