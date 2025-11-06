import { pool } from "../../libs/mysql.js";

export const deleteAppliedExam = async (req, res) => {
  const applicationId = Number(req.body.application_id);

  if (!applicationId) {
    return res.status(400).send("잘못된 요청입니다.");
  }

  try {
    await pool.query(
      "DELETE FROM exam_status WHERE application_id = ?", [
      applicationId,
    ]);

    // 2️⃣ 부모 삭제
    await pool.query(
      "DELETE FROM examinee_applies WHERE application_id = ?", [
      applicationId,
    ]);

    res.redirect("/pages/my-page");
  } catch (err) {
    console.error("삭제 중 오류 발생:", err);
    res.status(500).send("삭제 중 오류가 발생했습니다.");
  }
};
