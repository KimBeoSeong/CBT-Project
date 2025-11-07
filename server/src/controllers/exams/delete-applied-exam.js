import { pool } from "../../libs/mysql.js";
import { catchError } from "../../utils/index.js";

/**
 * 응시 신청 삭제 컨트롤러
 * - 시험을 이미 응시했을 경우 FK 제약으로 삭제 불가
 * @param {import('express').Request}
 * @param {import('express').Response}
 */
export const deleteAppliedExam = async (req, res) => {
  const applicationId = Number(req.body.application_id);

  if (!applicationId) {
    return res.status(400).send("잘못된 요청입니다.");
  }

  try {
    // 1️⃣ 자식 테이블 (exam_status) 먼저 삭제
    await pool.query(
      "DELETE FROM exam_status WHERE application_id = ?",
      [applicationId]
    );

    // 2️⃣ 부모 테이블 (examinee_applies) 삭제
    await pool.query(
      "DELETE FROM examinee_applies WHERE application_id = ?",
      [applicationId]
    );

    res.redirect("/pages/my-page");
  } catch (err) {
    // 3️⃣ FK 제약 위반 예외 (이미 응시한 시험)
    if (err.code === "ER_ROW_IS_REFERENCED_2") {
      console.warn(`⚠️ FK 제약으로 삭제 불가: application_id=${applicationId}`);
      return res
        .status(400)
        .send(catchError("이미 시험에 응시한 사용자는 삭제할 수 없습니다."));
    }

    // 기타 예외
    console.error("❌ 삭제 중 오류 발생:", err);
    res.status(500).send(catchError("삭제 중 서버 오류가 발생했습니다."));
  }
};
