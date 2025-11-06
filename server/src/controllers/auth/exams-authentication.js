import { pool } from "../../libs/mysql.js";

export const examAuthentication = async (req, res) => {
    try {
        const { candidate_id } = req.body;

        if (!candidate_id) {
            return res.status(400).render('exam-login', {
                success: false,
                message: "지원자 ID를 입력해주세요.",
            });
        }

        const [rows] = await pool.query(
            /* sql */`
            SELECT 
                eu.username,
                es.exam_name,
                NOW() AS exam_date
            FROM examinee_applies AS ea
            JOIN examinee_user AS eu 
                ON ea.user_id = eu.user_id
            JOIN exam_session AS es 
                ON ea.exam_id = es.exam_id
            WHERE ea.candidate_id = ?;
            `,
            [candidate_id]
        );

        console.log(rows);


        if (rows.length > 0) {
            return res.render('test/examineeLogin.html', {
                candidate: rows[0],
                candidate_id : candidate_id,
                loggedIn: true
            });


        } else {
            return res.status(400).render('test/examineeLogin.html', {
                success: false,
                message: "수험번호가 일치하지 않습니다",
            });
        }
    } catch (error) {
        console.error("examAuthentication 오류:", error);
        return res.status(500).render('test/examineeLogin.html', {
            success: false,
            message: "서버 오류가 발생했습니다.",
        });
    }
};