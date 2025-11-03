import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";
import { examList } from "../../mocks/exam-list.js";

/**
 * 시험 목록을 세부사항을 가져오는 컨트롤러
 * @param {*} req 
 * @param {*} res 
 */
export const getExamDetail = async (req, res) => {
  const [row] = await pool.query("select * from exam where id = 1");
  console.log(row);

  // datetime 형태 포맷
  row[0].exam_date = formatDate(new Date(row[0].exam_date), "yyyy-MM-dd HH:mm");
  row[0].exam_date = formatDate(new Date(row[0].exam_date), "yyyy-MM-dd HH:mm");

  row[0].application_start = formatDate(
    new Date(row[0].application_start),
    "yyyy-MM-dd HH:mm"
  );

  row[0].application_end = formatDate(
    new Date(row[0].application_end),
    "yyyy-MM-dd HH:mm"
  );

  // 신청 시험
  const examId = req.query.examNo
  const examInfo = examList.filter(e => e.exam_id == examId)
  console.log(examInfo[0])

  examInfo[0].apply_start_date = formatDate(new Date(examInfo[0].apply_start_date), "yyyy-MM-dd HH:mm");
  examInfo[0].apply_end_date = formatDate(new Date(examInfo[0].apply_end_date), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_start_time = formatDate(new Date(examInfo[0].exam_start_time), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_end_time = formatDate(new Date(examInfo[0].exam_end_time), "yyyy-MM-dd HH:mm");
  
  res.json({ data: examInfo[0] });
};
