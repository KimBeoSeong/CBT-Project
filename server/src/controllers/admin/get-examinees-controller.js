import { pool } from "../../libs/mysql.js";

export const getExamineesController = async (req, res) => {
  // 수험생 목록
  const [examineesList] = await pool.query("select * from examinee_user order by created_at desc");
  
  res.json({ examineesList: examineesList });
};