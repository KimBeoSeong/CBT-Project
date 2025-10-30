import { pool } from "../../libs/mysql.js";

export const postController = async (req, res) => {
    const [rows] = await pool.query('select * from exam');
    res.json({ data: rows })
};