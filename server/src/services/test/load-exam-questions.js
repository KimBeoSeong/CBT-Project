import { pool } from "../../libs/mysql.js";
import { catchError, readJsonFile } from "../../utils/index.js";

/**
 * 시험 문제 페이지 로드 컨트롤러
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export async function loadExamQuestions(req, res) {
  try {
    // ✅ 1. 세션/파라미터 검증
    const candidateId = req.session?.candidateId;
    const qNumber = Number(req.params.testqid || 1);
    const examId = Number(req.params.examId);

    if (!candidateId || isNaN(examId)) {
      return res
        .status(400)
        .send(
          catchError(
            "잘못된 접근입니다. (세션 또는 시험 ID 누락)",
            "/exams/login"
          )
        );
    }

    // ✅ 2. 응시자 신청 여부 확인
    const [applies] = await pool.query(
      `SELECT * FROM examinee_applies WHERE candidate_id = ?`,
      [candidateId]
    );

    if (applies.length === 0) {
      return res
        .status(403)
        .send(
          catchError("해당 시험에 응시 신청 정보가 없습니다.", "/exams/login")
        );
    }

    const { application_id } = applies[0];

    // ✅ 3. 문제 배열 가져오기
    const [examRows] = await pool.query(
      "SELECT bank_ids FROM exam_questions WHERE exam_id = ?",
      [examId]
    );

    if (examRows.length === 0 || !examRows[0].bank_ids) {
      return res
        .status(404)
        .send(
          catchError("시험 문제 구성이 존재하지 않습니다.", "/exams/login")
        );
    }

    // ✅ 4. bank_ids 파싱 (JSON or string 배열)
    let bankIds = examRows[0].bank_ids;
    if (typeof bankIds === "string") {
      try {
        bankIds = JSON.parse(bankIds);
      } catch {
        console.warn(
          "⚠️ bank_ids가 JSON 문자열이 아닙니다. 그대로 사용합니다."
        );
      }
    }

    if (!Array.isArray(bankIds)) {
      return res
        .status(500)
        .send(catchError("문제 배열 형식이 올바르지 않습니다."));
    }

    // ✅ 5. 문제 번호 유효성 검증
    if (qNumber < 1 || qNumber > bankIds.length) {
      return res
        .status(400)
        .send(catchError("요청한 문제 번호가 유효하지 않습니다."));
    }

    const qBankId = bankIds[qNumber - 1];
    if (!qBankId) {
      return res.status(404).send("문제 ID를 찾을 수 없습니다.");
    }

    // ✅ 6. 문제 이름 조회
    const [qRows] = await pool.query(
      "SELECT qname FROM question_bank WHERE qBank_id = ?",
      [qBankId]
    );

    if (qRows.length === 0) {
      return res
        .status(404)
        .send(catchError("해당 문제 파일을 찾을 수 없습니다."));
    }

    const qname = qRows[0].qname;

    // ✅ 7. JSON 문제 파일 읽기
    let data;
    try {
      data = await readJsonFile(qname);
    } catch (fileErr) {
      console.error("❌ 문제 JSON 파일 로드 실패:", fileErr.message);
      return res
        .status(500)
        .send(catchError("문제 파일을 불러오는 중 오류가 발생했습니다."));
    }

    // ✅ 8. 렌더링
    res.render("test/examQuestionView.html", {
      pd: data,
      examId,
      qNumber,
      application_id,
    });
  } catch (err) {
    console.error("❌ examQuestionsLoad 오류:", err.message);
    console.error(err);
    res
      .status(500)
      .send(catchError("문제를 불러오는 중 서버 오류가 발생했습니다."));
  }
}
