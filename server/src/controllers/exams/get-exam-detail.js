import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";

/**
 * 시험 목록을 가져오는 
 * @param {*} req 
 * @param {*} res 
 */
export const getExamDetail = async (req, res) => {
  const [row] = await pool.query("select * from exam where id = 1");
  console.log(row);

  // datetime 형태 포맷
  row[0].exam_date = formatDate(new Date(row[0].exam_date), "yyyy-MM-dd HH:mm");

  row[0].application_start = formatDate(
    new Date(row[0].application_start),
    "yyyy-MM-dd HH:mm"
  );

  row[0].application_end = formatDate(
    new Date(row[0].application_end),
    "yyyy-MM-dd HH:mm"
  );
  
  res.json({ data: row[0] });
};
