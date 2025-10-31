import { pool } from "../../libs/mysql.js";

const limit = 10; // 한 페이지당 표시할 문제 수
const pageLimit = 4; // 하단 페이지 번호 개수

/**
 * 문제 목록을 가져오는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const getAllQuestions = async (req, res) => {
    const nowpage = parseInt(req.params.nowpage || 1);
    const start = (nowpage - 1) * limit;

    try {
        const [rows] = await pool.query(`SELECT * FROM exam_q ORDER BY id DESC LIMIT ?, ?`, [start, limit]);
        const [[{ tot }]] = await pool.query(`SELECT COUNT(*) AS tot FROM exam_q`);

        const totalPage = Math.ceil(tot / limit);
        const startPage = Math.floor((nowpage - 1) / pageLimit) * pageLimit + 1;
        const endPage = Math.min(startPage + pageLimit, totalPage + 1);

        const pd = { nowpage, start, startPage, endPage, totalPage };

        res.render('questions/list.html', { mainData: rows, pd });
    } catch (err) {
        console.log('오류생겨서 리스트로 와요')
        console.log(' 목록 SQL 실패:', err.message);
        res.status(500).send('DB 오류');
    }
}