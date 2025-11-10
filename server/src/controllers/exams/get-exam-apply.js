import { pool } from "../../libs/mysql.js";

/**
 * 시험 신청 페이지 렌더링 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res
 */
export const getExamApply = async (req, res) => {
  const examId = req.query.examNo;
  const userId = req.session.user.userId;

  if (!examId) {
    return res.status(400).render("error", {
      message: "유효하지 않은 시험 번호입니다.",
    });
  }

  try {
    const [row] = await pool.query(
      `
      SELECT 
        exam_id,
        subject_type,
        exam_name,
        apply_start_date,
        apply_end_date,
        exam_start_time,
        exam_end_time
      FROM exam_session
      WHERE exam_id = ?
      `,
      [examId]
    );

    if (!row.length) {
      return res.status(404).render("error", {
        message: "시험 정보를 찾을 수 없습니다.",
      });
    }

    const examInfo = row[0];
    const examTime =
      (new Date(examInfo.exam_end_time) - new Date(examInfo.exam_start_time)) /
      (1000 * 60);

    res.render("exams/exam-apply", {
      examInfo,
      examTime,
    });
  } catch (err) {
    console.error("시험 정보 불러오기 오류:", err);
    res.status(500).render("error", { message: "서버 오류가 발생했습니다." });
  }
};
