import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";

export const getExamineeDetail = async (req, res) => {

  // 수험생 정보
  const [examineeInfo] = await pool.query("select * from examinee_user where user_id = ?", [req.params.userId]);

  return examineeInfo[0];
};

