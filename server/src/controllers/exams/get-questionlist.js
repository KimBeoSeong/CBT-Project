import fs from "fs/promises";
import { fileURLToPath } from "url";
import path from "path";
import { pool } from '../../libs/mysql.js';

// __dirname 수동 설정 (ESM 환경용)
const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);





export const getExamQuestionList = async (req, res) => {
    const { subject } = req.query;
    if (!subject) return res.status(400).send('선택된 시험이 없습니다.');

    try {
        const [rows] = await pool.query(
            'SELECT qBank_id, title, qType, qScore FROM question_bank WHERE subject = ?',
            [subject]
        );

        console.log(rows); // 실제 데이터 확인
        res.render('questions/searchExamQuestion.html', { questions: rows, subject });
    } catch (err) {
        console.error(err);
        res.status(500).send('DB 조회 중 오류 발생');
    }
}