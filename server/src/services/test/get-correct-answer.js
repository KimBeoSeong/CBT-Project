import { pool } from "../../libs/mysql.js";

/**
 * 정답지를 가져오는 서비스
 * @param {number} examId 
 * @param {number} userId 
 * @param {Record<number, any[]>} answered 
 */
export const getCorrectAnswers = async (examId, userId, answered) => {
  try {
    if (!userId || !examId) {
      throw new Error("사용자 정보나 시험 ID가 누락되었습니다.");
    }

    if (!answered || Object.keys(answered).length === 0) {
      throw new Error("채점할 답안이 없습니다.");
    }

    const bankIds = Object.keys(answered).map(Number);

    /** @type {[Pick<QuestionBank, 'bank_id' | 'correct_answer' | 'score'>[]]} */
    const [answers] = await pool.query(
      /* sql */ `
        SELECT bank_id, correct_answer, score
        FROM question_bank
        WHERE bank_id IN (${bankIds.map(() => "?").join(", ")})
      `,
      bankIds
    );

    return answers;
  } catch (err) {
    if (err instanceof Error) throw err;

    throw new Error('서버 에러 발생');
  }
}