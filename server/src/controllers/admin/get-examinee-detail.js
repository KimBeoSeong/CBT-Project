import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";

export const getExamineeDetail = async (req, res) => {

  // 수험생 목록
  const [examineeInfo] = await pool.query("select * from examinee_user where user_id = ?", [req.params.userId]);

    examineeInfo[0].created_at = formatDate(new Date(examineeInfo[0].created_at), "yyyy-MM-dd HH:mm");
    examineeInfo[0].updated_at = formatDate(new Date(examineeInfo[0].updated_at), "yyyy-MM-dd HH:mm");

  return examineeInfo[0];
};

