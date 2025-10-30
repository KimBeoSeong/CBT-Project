import { pool } from '../../libs/mysql.js';
import { createJson } from '../../utils/index.js';

/**
 * 문제 등록을 처리하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const insertQuestion = async (req, res) => {
    console.log(req.body)
    const { title, subject, answer, description } = req.body;
    
    if (!title) return res.send('제목을 입력하세요.');

    try {
        const [result] = await pool.query(
            `INSERT INTO exam_q (title, subject, answer, qname) VALUES (?, ?, ?, '')`,
            [title, subject, answer]
        );

        const insertId = result.insertId;
        const qname = subject + insertId;

        await pool.query(`UPDATE exam_q SET qname = ? WHERE id = ?`, [qname, insertId]);

        const questionData = { id: insertId, title, subject, answer, description, qname };
        await createJson(questionData);

        console.log(' 문제등록 성공:', insertId);
        res.redirect('/questions/');
    } catch (err) {
        console.log(' 문제등록 실패:', err.message);
        res.status(500).send('DB 오류');
    }
}