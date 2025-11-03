import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";
import { examList } from "../../mocks/exam-list.js";

export const examApplyController = async (req, res) => {

  
  const [examInfo] = await pool.query(`select * from exam_session where exam_id = ?`, [req.query.examNo]);

  // datetime 형태 포맷
  examInfo[0].apply_start_date = formatDate(new Date(examInfo[0].apply_start_date), "yyyy-MM-dd HH:mm");
  examInfo[0].apply_end_date = formatDate(new Date(examInfo[0].apply_end_date), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_start_time = formatDate(new Date(examInfo[0].exam_start_time), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_end_time = formatDate(new Date(examInfo[0].exam_end_time), "yyyy-MM-dd HH:mm");
  
  res.json({ examInfo: examInfo[0] });
};
