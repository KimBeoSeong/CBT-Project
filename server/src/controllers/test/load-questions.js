import { pool } from "../../libs/mysql.js";
import { examList } from "../../mocks/exam-list.js";
import { getExamPaper } from "../../utils/get-exam-paper.js";

/**
 * 해당 시험에 맞는 문제들을 불러오는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const loadQuestions = async (req, res) => {
  const examId = Number(req.params.examId) || 1;

  /** @type {[ExamSession[]]} */
  const [rows] = await pool.query(/* sql */`
    select * from exam_session where exam_id = ?
  `, [examId]);

  const examSession = rows[0];

  if (!examSession) {
    return res.json({ success: false, message: "일치하는 시험이 없음" });
  }

  res.json({
    success: true,
    examSession,
    message: "정상적으로 불러옴",
  });
};
