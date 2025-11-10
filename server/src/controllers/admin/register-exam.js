import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";
import { createSession } from "../../services/exams/create-session.js";
import { createExam } from "../../services/exams/create-exam.js";

/**
 * 시험 등록 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const registerExam = async (req, res) => {
  try {
    const {
      examName,
      subjectType,
      applyStartDate,
      applyEndDate,
      examStartTime,
      examEndTime,
      questions,
    } = req.body;

    if (
      !examName ||
      !subjectType ||
      !applyStartDate ||
      !applyEndDate ||
      !examStartTime ||
      !examEndTime
    ) {
      return res
        .status(400)
        .json({ success: false, message: "필수 필드 누락" });
    }

    if (!Array.isArray(questions) || questions.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "문항 정보가 유효하지 않습니다." });
    }

    const sessionId = await createSession({
      subject_type: subjectType,
      exam_name: examName,
      apply_start_date: applyStartDate,
      apply_end_date: applyEndDate,
      exam_start_time: examStartTime,
      exam_end_time: examEndTime,
    });

    await createExam(sessionId, questions);

    logger.info(`✅ 시험 등록 완료: sessionId=${sessionId}, name=${examName}`);
    res.json({
      success: true,
      message: "시험이 성공적으로 등록되었습니다.",
      sessionId,
    });
  } catch (err) {
    logger.error("❌ 시험 등록 실패:", err);
    res
      .status(500)
      .json({
        success: false,
        message: "서버 오류로 시험 등록에 실패했습니다.",
      });
  }
};
