import path from "path";
import { pool } from "../../libs/mysql.js";
import { fileURLToPath } from "url";
import fs from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 문제 삭제를 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const deleteQuestion = async (req, res) => {
  let ids = req.body.ids;
  console.log(ids);
  if (!Array.isArray(ids)) {
    ids = [ids];
  }
  if (!ids.length) return res.redirect('/questions?deleted=0&message=삭제할 항목이 없습니다.');

  try {
    // 삭제하려는 항목이 exam_questions에 참조되어 있는지 확인
    const conditions = ids.map(() => `JSON_CONTAINS(bank_ids, CAST(? AS JSON))`).join(' OR ');
    const [referenced] = await pool.query(
      `SELECT exam_id FROM exam_questions WHERE ${conditions}`,
      ids
    );

    if (referenced.length > 0) {
      // 참조된 시험 ID들을 문자열로 만들기
      const examList = referenced.map(r => r.exam_id).join(', ');

      return res.redirect(`/questions?deleted=0&message=해당 문제는 ${referenced.length}개의 시험(시험 ID: ${examList})에 참조되어 삭제할 수 없습니다.`);
    }

    // question_bank에서 qname 조회
    const [rows] = await pool.query(
      `SELECT qname FROM question_bank WHERE qBank_id IN (?)`,
      [ids]
    );

    // json 파일 삭제
    for (const row of rows) {
      const jsonPath = path.join(
        __dirname,
        "../../mocks/questions",
        `${row.qname}.json`
      );
      try {
        await fs.unlink(jsonPath);
        console.log(`파일 삭제 성공: ${row.qname}.json`);
      } catch {
        console.log(`파일 삭제 실패: ${row.qname}.json`);
      }
    }

    // DB 삭제
    await pool.query(`DELETE FROM question_bank WHERE qBank_id IN (?)`, [ids]);
    
<<<<<<< HEAD
    console.log(" DB 삭제 성공");
    res.redirect("/questions/");
=======
    console.log("DB 삭제 성공");
    res.redirect("/questions?deleted=1");
>>>>>>> a171ab480548c7b13f85c3d6e8c8b067fccf8cf4
  } catch (err) {
    console.log("삭제 실패:", err.message);
    return res.redirect('/questions?deleted=0&message=삭제 중 오류가 발생했습니다.');
  }
};
