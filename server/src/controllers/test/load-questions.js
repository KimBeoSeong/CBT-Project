import { examList } from "../../mocks/exam-list.js";
import { getExamPaper } from "../../utils/get-exam-paper.js";

/**
 * 해당 시험에 맞는 문제들을 불러오는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const loadQuestions = (req, res) => {
  const examId = Number(req.params.examId);

  const examSession = examList.find((session) => session.exam_id === examId);

  if (!examSession) {
    return res.json({ success: false, message: "일치하는 시험이 없음" });
  }

  const examPaper = getExamPaper(examId);
  if (examPaper.length === 0) {
    return res.json({ success: false, message: "문제들 못 불러옴" });
  }

  res.json({
    success: true,
    examSession,
    examPaper,
    message: "정상적으로 불러옴",
  });
};
