import { pool } from "../../libs/mysql.js";
import { createJson } from "../../utils/index.js";

/**
 * 문제 등록을 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const insertQuestion = async (req, res) => {
    console.log(req.body)
    const { title, subject,qType ,qAnswer,qScore, description,solution } = req.body;
    let answer = qAnswer;
    if (qType === "array") {
        const { answer1, answer2, answer3 } = req.body;
        answer = qAnswer + answer1 + answer2 + answer3;
    }
    
    if (!title) return res.send('제목을 입력하세요.');

    try {
        const [result] = await pool.query(
            `INSERT INTO question_bank (title, subject, qType, answer, qScore, qname) VALUES (?, ?, ?, ?, ?, '')`,
            [title, subject,qType, answer, qScore]
        );

    const insertId = result.insertId;
    const qname = subject + insertId;

    await pool.query(`UPDATE question_bank SET qname = ? WHERE qBank_id = ?`, [
      qname,
      insertId,
    ]);


        

        let option1, option2, option3, option4;
        let questionData;

        if (qType === "multiple") {
            const { m_option1, m_option2, m_option3, m_option4 } = req.body;
            option1 = m_option1;
            option2 = m_option2;
            option3 = m_option3;
            option4 = m_option4;

            questionData = { qBank_id:insertId, title, subject, qType, answer, description, qScore, qname, option1, option2, option3, option4,solution};
        }
        else if (qType === "array") {
            const { a_option1, a_option2, a_option3, a_option4 } = req.body;
            option1 = a_option1;
            option2 = a_option2;
            option3 = a_option3;
            option4 = a_option4;

            questionData = { qBank_id:insertId, title, subject, qType, answer, description, qScore, qname, option1, option2, option3, option4,solution };
        }
        else {
            questionData = { qBank_id:insertId, title, subject, qType, answer, description, qScore, qname ,solution};
        }

        await createJson(questionData);

        console.log(' 문제등록 성공:', insertId);
        res.redirect('/questions/');
    } catch (err) {
        console.log(' 문제등록 실패:', err.message);
        res.status(500).send('DB 오류');
    }
}
/**
 * 문제 유형은 multiple(객관식),subjective(주관식),array(배열형)
 */