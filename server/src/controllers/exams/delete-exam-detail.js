import { pool } from "../../libs/mysql.js";
import { mailer } from "../../libs/nodemailer.js";
import { format } from "date-fns";

/**
 * 시험 삭제 컨트롤러
 * - 시험 시작 3일 전까지만 삭제 가능
 * - 삭제 시 관련 수험생 신청 내역/시험 문제 함께 삭제
 * - 수험생에게 이메일 통보
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const deleteExamDetail = async (req, res) => {
  const examId = Number(req.params.id);
  if (!examId) return res.status(400).json({ error: "잘못된 시험 ID입니다." });

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // ✅ 1️⃣ 시험 일정 확인
    const [examRows] = await connection.query(
      `SELECT exam_name, exam_start_time FROM exam_session WHERE exam_id = ?`,
      [examId]
    );

    if (!examRows.length) {
      await connection.rollback();
      return res.status(404).json({ error: "해당 시험을 찾을 수 없습니다." });
    }

    const exam = examRows[0];
    const examDate = new Date(exam.exam_start_time);
    const now = new Date();

    const daysLeft = (examDate - now) / (1000 * 60 * 60 * 24);

    if (daysLeft <= 3) {
      await connection.rollback();
      return res
        .status(400)
        .json({
          error:
            "시험 시작 3일 이내 혹은 응시 중/응시 종료된 시험은 삭제가 불가능합니다.",
        });
    }

    // ✅ 2️⃣ 해당 시험에 신청한 수험생 목록 조회 (이메일용)
    const [applicants] = await connection.query(
      `
      SELECT u.email, u.username, a.application_id
      FROM examinee_applies a
      JOIN examinee_user u ON a.user_id = u.user_id
      WHERE a.exam_id = ?
      `,
      [examId]
    );

    // ✅ 3️⃣ 응시자 관련 데이터 우선 삭제
    await connection.query(
      `DELETE FROM exam_status WHERE application_id IN (SELECT application_id FROM examinee_applies WHERE exam_id = ?)`,
      [examId]
    );

    await connection.query(`DELETE FROM examinee_applies WHERE exam_id = ?`, [
      examId,
    ]);

    // ✅ 4️⃣ 시험 문제 및 세션 삭제
    await connection.query(`DELETE FROM exam_questions WHERE exam_id = ?`, [
      examId,
    ]);
    const [result] = await connection.query(
      `DELETE FROM exam_session WHERE exam_id = ?`,
      [examId]
    );

    if (result.affectedRows === 0) {
      await connection.rollback();
      return res.status(404).json({ error: "해당 시험을 찾을 수 없습니다." });
    }

    // ✅ 5️⃣ 수험생들에게 이메일 통보
    for (const applicant of applicants) {
      const mailOptions = {
        to: applicant.email,
        subject: `[CBT 시스템] '${exam.exam_name}' 시험 취소 안내`,
        html: /* html */ `
          <p>안녕하세요, ${applicant.username}님.</p>
          <p>귀하가 신청하신 <strong>'${
            exam.exam_name
          }'</strong> 시험이 주최 측 사정으로 인해 취소되었습니다.</p>
          <p>시험 일정: ${format(examDate, "yyyy-MM-dd HH:mm")}</p>
          <p>이로 인해 불편을 드려 죄송하며, 추후 재응시 기회가 마련될 예정입니다.</p>
          <hr/>
          <p style="color: gray; font-size: 0.85rem;">본 메일은 발신 전용입니다.</p>
        `,
      };

      try {
        await mailer.sendMail(mailOptions);
      } catch (mailErr) {
        console.warn(
          `⚠️ 메일 전송 실패 (${applicant.email}):`,
          mailErr.message
        );
      }
    }

    await connection.commit();
    res.json({ message: "시험 및 관련 응시자 정보가 삭제되었습니다." });
  } catch (err) {
    console.error("❌ 삭제 중 오류 발생:", err);
    await connection.rollback();
    res.status(500).json({ error: "시험 삭제 중 서버 오류가 발생했습니다." });
  } finally {
    connection.release();
  }
};
