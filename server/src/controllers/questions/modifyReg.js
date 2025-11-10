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
    let qid = Number(qBank_id)
    let requiredFields = { 
        제목: title, 
        과목: subject, 
        문제유형: qType, 
        정답: qAnswer, 
        배점: qScore, 
        문제설명: description, 
        해설: solution
    };
    let option1, option2, option3, option4;
    let questionData;
    if (qType === "multiple") {
            const { m_option1, m_option2, m_option3, m_option4 } = req.body;
            option1 = m_option1;
            option2 = m_option2;
            option3 = m_option3;
            option4 = m_option4;
            Object.assign(requiredFields, {
                보기1: m_option1,
                보기2: m_option2,
                보기3: m_option3,
                보기4: m_option4
            });
            
        }
        else if (qType === "array") {
            const { answer1, answer2, answer3 } = req.body;
            
            const { a_option1, a_option2, a_option3, a_option4 } = req.body;
            option1 = a_option1;
            option2 = a_option2;
            option3 = a_option3;
            option4 = a_option4;
            Object.assign(requiredFields, {
                보기1: a_option1,
                보기2: a_option2,
                보기3: a_option3,
                보기4: a_option4,
                정답1: qAnswer,
                정답2: answer1,
                정답3: answer2,
                정답4: answer3
            });
            answer = qAnswer + answer1 + answer2 + answer3;
        }
        else {
            console.log("단답형이라 여기 지나감")
        }

    const missing = Object.entries(requiredFields)
        .filter(([_, value]) => !value || value.trim() === '')
        .map(([key]) => key);

    if (missing.length > 0) {
        // 클라이언트로 경고창 스크립트를 바로 응답
        return res.send(`
            <script>
                alert("다음 항목이 입력되지 않았습니다: ${missing.join(', ')}");
                history.back();
            </script>
        `);
    }
  try {
    // 기존 qname 가져오기
    const [[oldData]] = await pool.query(
      `SELECT qname FROM question_bank WHERE qBank_id = ?`,
      [qid]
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
        const qname = subject + qid;
        await pool.query(
            `UPDATE question_bank SET title = ?, subject = ?,qType = ? ,answer = ?,qScore = ? ,qname = ? WHERE qBank_id = ?`,
            [title, subject,qType ,answer, qScore, qname, qid]
        );


        //문제 유형에 따라 json파일에 들어갈 내용 구분
        if(qType === "multiple"){
            questionData = { qBank_id:qid, title, subject, qType, answer, description, qScore, qname, option1, option2, option3, option4,solution};
        }
        else if(qType === "array"){
            questionData = { qBank_id:qid, title, subject, qType, answer, description, qScore, qname, option1, option2, option3, option4,solution };
        }
        else{
            questionData = { qBank_id:qid, title, subject, qType, answer, description, qScore, qname ,solution};
        }
        await createJson(questionData);
        

        console.log(' 문제갱신 성공:', qid);
        res.redirect(`/questions/detail/${qname}/${nowpage}?updated=1`);
        //res.json({ chk: true, qname, nowpage });
    } catch (err) {
        console.log(' 문제갱신 실패:', err);
        res.status(500).send('DB 오류');
    }
}