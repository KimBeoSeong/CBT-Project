import { pool } from "../../libs/mysql.js";

/**
 * 시험 신청 정보 확인 페이지 렌더링
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const getExamCheck = async (req, res) => {
  const examId = req.query.examNo;
  const userId = req.session?.user?.userId;

  console.log(userId);

  if (!examId || !userId) {
    return res.status(400).render("error", {
      message: "잘못된 요청입니다.",
    });
  }

  try {
    // 시험 정보 조회
    const [examRows] = await pool.query(
      `
      SELECT 
        exam_id, exam_name, exam_code,
        subject_type, apply_start_date, apply_end_date,
        exam_start_time, exam_end_time
      FROM exam_session
      WHERE exam_id = ?
      `,
      [examId]
    );

    // 수험자 정보 조회
    const [userRows] = await pool.query(
      `
      SELECT user_id, id, username, email
      FROM examinee_user
      WHERE user_id = ?
      `,
      [userId]
    );

    if (!examRows.length || !userRows.length) {
      return res.status(404).render("error", {
        message: "시험 정보 또는 수험자 정보를 찾을 수 없습니다.",
      });
    }

    const examInfo = examRows[0];
    const examineeInfo = userRows[0];

    const examTime =
      (new Date(examInfo.exam_end_time) - new Date(examInfo.exam_start_time)) /
      (1000 * 60);

    res.render("exams/exam-check", {
      examInfo,
      examineeInfo,
      examTime,
    });
  } catch (err) {
    console.error("시험 정보 확인 오류:", err);
    res.status(500).render("error", {
      message: "서버 오류가 발생했습니다.",
    });
  }
};
