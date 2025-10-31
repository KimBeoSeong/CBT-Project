import path from 'path';
import { pool } from '../../libs/mysql.js';
import { fileURLToPath } from 'url';
import  fs  from 'fs/promises';
import { createJson } from '../../utils/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 문제 수정을 처리하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const modifyReg = async (req, res) => {
    const { id, title, subject, answer, description, nowpage,qType,qScore} = req.body;
    

    try {
        // 기존 qname 가져오기
        const [[oldData]] = await pool.query(`SELECT qname FROM exam_q WHERE id = ?`, [id]);
        const oldQname = oldData.qname;

        // 기존 JSON 삭제
        const jsonPath = path.join(__dirname, '../../mocks/questions', `${oldQname}.json`);
        try {
            await fs.unlink(jsonPath);
            console.log(`파일 삭제 성공: ${oldQname}.json`);
        } catch (err) {
            console.error(err);
            console.log(` 파일 삭제 실패: ${oldQname}.json`);
        }

        // 새 qname 및 DB 업데이트
        const qname = subject + id;
        await pool.query(
            `UPDATE exam_q SET title = ?, subject = ?,qType = ? ,answer = ?,qScore ,qname = ? WHERE id = ?`,
            [title, subject,qType ,answer, qScore, qname, id]
        );

        let option1,option2,option3,option4
        if (qType=="multiple"){
            ({option1,option2,option3,option4} = req.body);
            // 새 JSON 파일 생성
            const questionData = { id, title, subject,qType, answer, description,qScore, qname,option1,option2,option3,option4 };
            await createJson(questionData);
        }
        else{
            // 새 JSON 파일 생성
            const questionData = { id, title, subject,qType, answer, description,qScore, qname };
            await createJson(questionData);
        }
        

        console.log(' 문제갱신 성공:', id);
        res.json({ chk: true, qname, nowpage });
    } catch (err) {
        console.log(' 문제갱신 실패:', err);
        res.status(500).send('DB 오류');
    }
}