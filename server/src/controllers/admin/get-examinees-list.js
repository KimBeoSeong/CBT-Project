import { pool } from "../../libs/mysql.js";

export const getExamineesList = async (req, res) => {
  // 수험생 목록
  const [examineesList] = await pool.query("select * from examinee_user order by created_at desc");
  
  return examineesList;
};