import { pool } from "../../libs/mysql.js";
import { catchError } from "../../utils/index.js";

/**
 * 응시 신청 삭제 컨트롤러
 * - 시험을 이미 응시했을 경우 FK 제약으로 삭제 불가
 * - 트랜잭션 처리로 정합성 보장
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const deleteAppliedExam = async (req, res) => {
  const applicationId = Number(req.body.application_id);

  if (!applicationId) {
    return res.status(400).send("잘못된 요청입니다.");
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // 1️⃣ exam_status 삭제
    const [statusResult] = await connection.query(
      /* sql */ `DELETE FROM exam_status WHERE application_id = ?`,
      [applicationId]
    );

    // 2️⃣ examinee_applies 삭제
    const [applyResult] = await connection.query(
      /* sql */ `DELETE FROM examinee_applies WHERE application_id = ?`,
      [applicationId]
    );

    // 3️⃣ 삭제 결과 검증
    if (applyResult.affectedRows === 0) {
      throw new Error(`application_id=${applicationId} 해당 신청 내역을 찾을 수 없습니다.`);
    }

    await connection.commit();

    console.log(`✅ 삭제 완료: application_id=${applicationId}`);
    res.redirect("/pages/my-page");

  } catch (err) {
    // 4️⃣ FK 제약 예외 (시험 응시 기록이 존재)
    if (err.code === "ER_ROW_IS_REFERENCED_2") {
      console.warn(`⚠️ FK 제약으로 삭제 불가: application_id=${applicationId}`);
      await connection.rollback();
      return res
        .status(400)
        .send(catchError("이미 시험에 응시한 사용자는 삭제할 수 없습니다."));
    }

    // 5️⃣ 기타 예외 처리
    console.error("❌ 삭제 중 오류 발생:", err);
    await connection.rollback();
    res.status(500).send(catchError("삭제 중 서버 오류가 발생했습니다."));
  } finally {
    connection.release();
  }
};
