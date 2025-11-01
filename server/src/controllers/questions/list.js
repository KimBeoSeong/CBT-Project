import { pool } from "../../libs/mysql.js";

const limit = 3; // 한 페이지당 표시할 문제 수
const pageLimit = 3; // 하단 페이지 번호 개수

/**
 * 문제 목록을 가져오는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const getAllQuestions = async (req, res) => {
    // nowpage 안전하게 처리
    let nowpage = parseInt(req.params.nowpage, 10);
    if (isNaN(nowpage) || nowpage < 1) nowpage = 1;

    const limit = 3; // 페이지당 항목 수
    const start = (nowpage - 1) * limit;

    try {
        const [rows] = await pool.query(
            `SELECT * FROM exam_q ORDER BY id DESC LIMIT ?, ?`,
            [start, limit]
        );
        const [[{ tot }]] = await pool.query(`SELECT COUNT(*) AS tot FROM exam_q`);

        const totalPage = Math.ceil(tot / limit);
        const startPage = Math.floor((nowpage - 1) / pageLimit) * pageLimit + 1;
        const endPage = Math.min(startPage + pageLimit, totalPage + 1);

        const pd = { nowpage, start, startPage, endPage, totalPage };
        res.render('questions/list.html', { mainData: rows, pd });
    } catch (err) {
        console.log('서버에러: ', err);
        res.status(500).send('DB 오류');
    }
};
export const searchQuestions = async (req, res) => {
    console.log("나 문제검색지나가요");

    const subject = req.query.subject || null;
    const qType = req.query.qType || null;
    const limit = 3;
    const nowpage = parseInt(req.query.nowpage) || 1;
    const start = (nowpage - 1) * limit;

    // 아무 조건도 없으면 전체 목록으로 이동
    if (!subject && !qType) {
        console.log('필터 없음 → 전체 목록 이동');
        return res.redirect('/questions/1');
    }

    try {
        let sql = 'SELECT * FROM exam_q';
        let totSql = 'SELECT COUNT(*) AS tot FROM exam_q';
        let params = [];

        if (subject) {
            sql += ' WHERE subject = ?';
            totSql += ' WHERE subject = ?';
            params.push(subject);
        }
        if (qType) {
            sql += subject ? ' AND qType = ?' : ' WHERE qType = ?';
            totSql += subject ? ' AND qType = ?' : ' WHERE qType = ?';
            params.push(qType);
        }

        sql += ' ORDER BY id DESC LIMIT ?, ?';
        params.push(start, limit);

        const [rows] = await pool.query(sql, params);
        const [[{ tot }]] = await pool.query(totSql, params.slice(0, params.length - 2));

        const totalPage = Math.ceil(tot / limit);
        const pageLimit = 3;
        const startPage = Math.floor((nowpage - 1) / pageLimit) * pageLimit + 1;
        const endPage = Math.min(startPage + pageLimit, totalPage + 1);

        const pd = { nowpage, start, startPage, endPage, totalPage };

        res.render('questions/searchlist.html', {
            mainData: rows,
            pd,
            subject,
            qType
        });
    } catch (err) {
        console.log('서버에러: ', err);
        console.log('목록 SQL 실패:', err.message);
        res.status(500).send('DB 오류');
    }
};