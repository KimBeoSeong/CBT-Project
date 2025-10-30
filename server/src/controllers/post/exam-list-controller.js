
import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";

export const examListController = async (req, res) => {
    const [rows] = await pool.query('select * from exam');
    // datetime 형태 포맷
    for (const ee of rows) {
        ee.exam_date = formatDate(new Date(ee.exam_date), "yyyy-MM-dd HH:mm")
    }
    res.json({ data: rows });
};