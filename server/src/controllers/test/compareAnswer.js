import { pool } from "../../libs/mysql.js";

/**
 * 정답 비교 및 채점 처리
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export async function compareAnswer(req, res) {
  const { answers, application_id } = req.body;

  if (!answers || !application_id) {
    return res.status(400).send("잘못된 요청입니다.");
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const parsedAnswers = JSON.parse(answers);
    if (!Array.isArray(parsedAnswers) || parsedAnswers.length === 0) {
      throw new Error("유효하지 않은 answers 데이터입니다.");
    }

    // ✅ 1️⃣ 문제 ID 추출
    const questionIds = parsedAnswers
      .filter((item) => item && Object.keys(item).length > 0)
      .map((item) => Number(Object.keys(item)[0]));

    // ✅ 2️⃣ 문제 정답/배점 한 번에 조회
    const [questionRows] = questionIds.length
      ? await connection.query(
          `SELECT qBank_id, answer, qScore FROM question_bank WHERE qBank_id IN (?)`,
          [questionIds]
        )
      : [[]];

    // 맵으로 변환
    const questionMap = Object.fromEntries(
      questionRows.map((q) => [
        q.qBank_id,
        { answer: q.answer, qScore: q.qScore },
      ])
    );

    // ✅ 3️⃣ 정답 비교 및 점수 계산
    let totalScore = 0;
    let correctCount = 0;
    const OX = [];

    for (const item of parsedAnswers) {
      // 🚧 null, undefined, 빈 객체 방어
      if (!item || Object.keys(item).length === 0) {
        OX.push("-");
        continue;
      }

      const qBankId = Number(Object.keys(item)[0]);
      const userAnswer = item[qBankId]?.[0]; // optional chaining

      // 🚧 비어있는 답안 처리
      if (
        userAnswer === null ||
        userAnswer === "" ||
        userAnswer === undefined
      ) {
        OX.push("-");
        continue;
      }

      const correctInfo = questionMap[qBankId];
      if (!correctInfo) {
        OX.push("-");
        continue;
      }

      if (userAnswer === correctInfo.answer) {
        totalScore += correctInfo.qScore;
        correctCount++;
        OX.push("O");
      } else {
        OX.push("X");
      }
    }

    const totalMaxScore = 100; // 시험 총점 (없을 시 100점 기본)
    const passRate = 0.7; // 합격 기준 70%
    const passThreshold = totalMaxScore * passRate;

    const passed = totalScore >= passThreshold ? 1 : 0;
    const passedMessage = passed ? "합격" : "불합격";

    console.log(
      `총점: ${totalScore} / 최대점수: ${totalMaxScore} / 합격기준: ${passThreshold} (${passedMessage})`
    );

    // ✅ 5️⃣ DB 상태 업데이트
    await connection.query(
      `UPDATE exam_status SET score = ?, passed = ? WHERE application_id = ?`,
      [totalScore, passed, application_id]
    );

    await connection.query(
      `UPDATE examinee_applies SET test_status = 'finished' WHERE application_id = ?`,
      [application_id]
    );

    // ✅ 6️⃣ 수험번호 가져오기
    const [[candidateRow]] = await connection.query(
      `SELECT candidate_id FROM examinee_applies WHERE application_id = ?`,
      [application_id]
    );

    const candidate_id = candidateRow?.candidate_id ?? "-";

    await connection.commit();

    // ✅ 7️⃣ 결과 페이지 렌더링
    res.render("test/result.html", {
      candidate_id,
      score: totalScore,
      correctAnswers: correctCount,
      passedMessage,
      OX,
    });

    delete req.session.candidateId;
  } catch (err) {
    await connection.rollback();
    console.error("❌ compareAnswer 오류:", err);
    res.status(500).send("서버 오류가 발생했습니다. 다시 시도해주세요.");
  } finally {
    connection.release();
  }
}
