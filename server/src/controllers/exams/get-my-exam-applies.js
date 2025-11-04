import { pool } from "../../libs/mysql.js";

export const getMyExamApplies = async (req, res) => {
    const userId = 7; // req.session?.user?.userId;
    
    const [response] = await pool.query(`
        select * from examinee_applies where user_id = ?
    `, [userId]);

    res.json({ data: response, message: '신청 결과 가져오기 성공' });
}