import { pool } from '../../libs/mysql.js';
import { createJson } from '../../utils/index.js';

/**
 * 문제 등록을 처리하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const insertQuestion = async (req, res) => {
    console.log(req.body)
    const { title, subject,qType ,answer,qScore, description } = req.body;
    
    if (!title) return res.send('제목을 입력하세요.');

    try {
        const [result] = await pool.query(
            `INSERT INTO exam_q (title, subject, qType, answer, qScore, qname) VALUES (?, ?, ?, ?, ?, '')`,
            [title, subject,qType, answer, qScore]
        );

        const insertId = result.insertId;
        const qname = subject + insertId;

        await pool.query(`UPDATE exam_q SET qname = ? WHERE id = ?`, [qname, insertId]);


        

        let option1,option2,option3,option4
        if (qType=="multiple"){
            ({option1,option2,option3,option4} = req.body);
            // 새 JSON 파일 생성
            const questionData = { id: insertId, title, subject,qType, answer, description,qScore, qname,option1,option2,option3,option4 };
            await createJson(questionData);
        }
        else{
            // 새 JSON 파일 생성
            const questionData = {id: insertId, title, subject,qType, answer, description,qScore, qname };
            await createJson(questionData);
        }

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