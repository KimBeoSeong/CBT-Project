import { pool } from "../../libs/mysql.js";
import { readJsonFile } from "../../utils/index.js";

//  문제 출력 함수
export async function loadExamQuestions(req, res) {
  try {
    const application_id = 1
    const qNumber = Number(req.params.testqid || 1);
    const examId = Number(req.params.examId);

    console.log("시험번호:", examId, "문제번호:", qNumber);

    // 시험 아이디로 문제 배열 가져오기
    const [rows] = await pool.query(
      "SELECT bank_ids FROM exam_questions WHERE exam_id = ?",
      [examId]
    );

    //console.log(rows);

    let bankIds = rows[0].bank_ids;
    //console.log("문제고유id 배열 :", bankIds);

    const qBankId = bankIds[qNumber - 1];
    console.log("문제고유id :", qBankId);

    // 문제 이름 조회
    const [qRows] = await pool.query(
      "SELECT qname FROM question_bank WHERE qBank_id = ?",
      [qBankId]
    );

    if (qRows.length === 0) {
      return res.status(404).send("해당 문제를 찾을 수 없습니다.");
    }

    const qname = qRows[0].qname;
    //console.log("문제파일명:", qname);

    // JSON 파일 읽기
    const data = await readJsonFile(qname);

    //렌더링
    const pd = data;
    //console.log(pd)
    //const { title, qType, qScore, description } = data;
    //const pd = { title, qType, qScore, description };

    res.render("test/examQuestionView.html", { pd, examId, qNumber,application_id });
  } catch (err) {
    console.log("examQuestionsLoad 오류:", err.message);
    console.log(err);
    res.status(500).send("문제를 불러오는 중 오류 발생");
  }
}
