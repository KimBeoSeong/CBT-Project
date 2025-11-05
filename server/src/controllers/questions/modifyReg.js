import path from "path";
import { pool } from "../../libs/mysql.js";
import { fileURLToPath } from "url";
import fs from "fs/promises";
import { createJson } from "../../utils/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 문제 수정을 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const modifyReg = async (req, res) => {
  const { qBank_id, title, subject, qAnswer, description, nowpage,qType,qScore,solution} = req.body;
    let answer = qAnswer;
    if (qType === "array") {
        const { answer1, answer2, answer3 } = req.body;
        answer = qAnswer + answer1 + answer2 + answer3;
    }
    console.log("모디파이",req.body)
  try {
    // 기존 qname 가져오기
    const [[oldData]] = await pool.query(
      `SELECT qname FROM question_bank WHERE qBank_id = ?`,
      [qBank_id]
    );
    const oldQname = oldData.qname;

    // 기존 JSON 삭제
    const jsonPath = path.join(
      __dirname,
      "../../mocks/questions",
      `${oldQname}.json`
    );
    
    try {
      await fs.unlink(jsonPath);
      console.log(`파일 삭제 성공: ${oldQname}.json`);
    } catch (err) {
      console.error(err);
      console.log(` 파일 삭제 실패: ${oldQname}.json`);
    }

        // 새 qname 및 DB 업데이트
        const qname = subject + qBank_id;
        await pool.query(
            `UPDATE question_bank SET title = ?, subject = ?,qType = ? ,answer = ?,qScore = ? ,qname = ? WHERE qBank_id = ?`,
            [title, subject,qType ,answer, qScore, qname, qBank_id]
        );

        let option1, option2, option3, option4;
        let questionData;

        if (qType === "multiple") {
            const { m_option1, m_option2, m_option3, m_option4 } = req.body;
            option1 = m_option1;
            option2 = m_option2;
            option3 = m_option3;
            option4 = m_option4;

            questionData = { qBank_id, title, subject, qType, answer, description, qScore, qname, option1, option2, option3, option4,solution };
        }
        else if (qType === "array") {
            const { a_option1, a_option2, a_option3, a_option4 } = req.body;
            option1 = a_option1;
            option2 = a_option2;
            option3 = a_option3;
            option4 = a_option4;

            questionData = { qBank_id, title, subject, qType, answer, description, qScore, qname, option1, option2, option3, option4,solution };
        }
        else {
            questionData = { qBank_id, title, subject, qType, answer, description, qScore, qname,solution };
        }

        await createJson(questionData);
        

        console.log(' 문제갱신 성공:', qBank_id);
        res.redirect(`/questions/detail/${qname}/${nowpage}`);
        //res.json({ chk: true, qname, nowpage });
    } catch (err) {
        console.log(' 문제갱신 실패:', err);
        res.status(500).send('DB 오류');
    }
}