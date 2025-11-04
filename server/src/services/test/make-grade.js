/**
 * @typedef {Record<BankId, any[]>} AnswerSheet
 */

import { pool } from "../../libs/mysql.js";

/**
 * @typedef {Object} DBAnswer
 * @property {number} bank_id
 * @property {string} correct_answer
 * @property {number} score
 */

/**
 * 채점을 처리하는 서비스
 * @param {DBAnswer[]} answers
 * @param {AnswerSheet} answered
 * @param {number} examId
 * @param {number} userId
 */
export const makeGrade = async (answers, answered, examId, userId) => {
  try {
    const correctMap = Object.fromEntries(
      answers.map((a) => [a.bank_id, [JSON.parse(a.correct_answer), a.score]])
    );

    const results = Object.entries(answered).map(([bankId, userAnswer]) => {
      const [correctAnswer, score] = correctMap[bankId] ?? [null, 0];

      const isArray = Array.isArray(correctAnswer);
      const normalizedUser = isArray ? [...userAnswer].sort() : userAnswer;
      const normalizedCorrect = isArray
        ? [...correctAnswer].sort()
        : correctAnswer;

      const isCorrect =
        JSON.stringify(normalizedUser) === JSON.stringify(normalizedCorrect);

      return {
        bank_id: Number(bankId),
        isCorrect,
        score: isCorrect ? score : 0,
      };
    });

    const totalScore = results.reduce((sum, r) => sum + r.score, 0);
    const correctCount = results.reduce(
      (sum, r) => sum + (r.isCorrect ? 1 : 0),
      0
    );

    /** @type {[{ test_status: string }[]]} */
    const [rows] = await pool.query(
      /* sql */ `
        SELECT test_status FROM examinee_status 
        WHERE exam_id = ? AND user_id = ?
      `,
      [examId, userId]
    );

    const isBanned = rows.length > 0 && rows[0].test_status === "banned";

    await pool.query(
      /* sql */ `
        UPDATE examinee_status 
        SET score = ?, correctly_answered = ?, test_status = ?
        WHERE exam_id = ? AND user_id = ?
      `,
      [
        totalScore,
        correctCount,
        isBanned ? "banned" : "submitted",
        examId,
        userId,
      ]
    );

    return {
      success: true,
      message: "채점 완료",
      results,
      totalScore,
      correctCount,
    };
  } catch (err) {
    if (err instanceof Error) throw err;

    throw new Error("서버 에러 발생");
  }
};