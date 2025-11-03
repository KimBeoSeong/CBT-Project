import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";
import { examList } from "../../mocks/exam-list.js";
import { examinees } from "../../mocks/examinees.js";

export const examCheckController = async (req, res) => {
  const [examInfo] = await pool.query(`select * from exam_session where exam_id = ${req.query.examNo}`);

  // datetime 형태 포맷
  examInfo[0].apply_start_date = formatDate(new Date(examInfo[0].apply_start_date), "yyyy-MM-dd HH:mm");
  examInfo[0].apply_end_date = formatDate(new Date(examInfo[0].apply_end_date), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_start_time = formatDate(new Date(examInfo[0].exam_start_time), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_end_time = formatDate(new Date(examInfo[0].exam_end_time), "yyyy-MM-dd HH:mm");
  
  // 수험자 조회
  const [examinee] = await pool.query("select * from examinee_user where user_id = 1");

  
  res.json({ examInfo: examInfo[0], examineeInfo: examinee[0] });
};
