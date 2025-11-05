import { logger } from "../../libs/winston.js";
import { getCorrectAnswers } from "../../services/test/get-correct-answer.js";
import { makeGrade } from "../../services/test/make-grade.js";

/**
 * @typedef {number} BankId
 * @typedef {Record<BankId, any[]>} AnswerSheet
 */

/**
 * 자동 채점 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const autoGrade = async (req, res) => {
  try {
    /** @type {{ answered: AnswerSheet, examId: number }} */
    const { answered } = req.body;

    const examId = 1001;
    const userId = 1;

    const answers = await getCorrectAnswers(examId, userId, answered);

    const gradeResult = await makeGrade(answers, answered, examId, userId);
  
    res.status(200).json(gradeResult);
  } catch (err) {
    logger.error(`자동 채점 실패: ${err.message || err}`);
    res.status(500).json({
      success: false,
      message: err instanceof Error ? err.message : "서버 에러 발생",
    });
  }
};