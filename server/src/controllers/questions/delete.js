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
  const ids = req.body.ids;
  console.log(ids)
  if (!ids) return res.send("삭제할 항목이 없습니다.");

  try {
    const [rows] = await pool.query(
      `SELECT qname FROM question_bank WHERE qBank_id IN (?)`,
      [ids]
    );

    for (const row of rows) {
      const jsonPath = path.join(
        __dirname,
        "../../mocks/questions",
        `${row.qname}.json`
      );
      console.log(jsonPath)
      try {
        await fs.unlink(jsonPath);
        console.log(`파일 삭제 성공: ${row.qname}.json`);
      } catch {
        console.log(`파일 삭제 실패: ${row.qname}.json`);
      }
    }

    await pool.query(`DELETE FROM question_bank WHERE qBank_id IN (?)`, [ids]);
    
    console.log(" DB 삭제 성공");
    res.redirect("/questions?deleted=1");
  } catch (err) {
    console.log(" 삭제 실패:", err.message);
    res.status(500).send("DB 오류");
  }
};
