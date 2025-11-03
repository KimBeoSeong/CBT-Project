import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";

export const examCheckController = async (req, res) => {
  const examId = req.query.examNo;
  const userId = req.session.user.id;

  // 시험 정보
  const [examInfo] = await pool.query(`select * from exam_session where exam_id = ?`, [examId]);

  // 수험자 정보
  const [examinee] = await pool.query(`select * from examinee_user where id = ?`, [userId]);

  // datetime 형태 포맷
  examInfo[0].apply_start_date = formatDate(new Date(examInfo[0].apply_start_date), "yyyy-MM-dd HH:mm");
  examInfo[0].apply_end_date = formatDate(new Date(examInfo[0].apply_end_date), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_start_time = formatDate(new Date(examInfo[0].exam_start_time), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_end_time = formatDate(new Date(examInfo[0].exam_end_time), "yyyy-MM-dd HH:mm");

  // const examCode = examInfo[0].exam_code;
  // const [row] = await pool.query(`select count(*) AS 'count' from examinee_applies where exam_id = ?`, [examId]);

  // const count =  row[0].count + 1;

  // const candidateId = `${examCode}-${String(count).padStart(4,'0')}`;
  
  // console.log('candidateId: ', candidateId);

  // // 시험 신청 정보 insert
  // await pool.query(`insert into examinee_applies (exam_id, user_id, candidate_id values (?,?,?)`, [examId, examinee[0].user_id, candidateId]);

  res.json({ examInfo: examInfo[0], examineeInfo: examinee[0] });
};

export const applyCompleteController = async (req, res) => {
  const { examInfo, examineeInfo } = req.body;

  console.log(examInfo);
  console.log(examineeInfo);

  const examCode = examInfo.exam_code;
  const [row] = await pool.query(`select count(*) AS 'count' from examinee_applies where exam_id = ?`, [examInfo.exam_id]);

  const count =  row[0].count + 1;

  const candidateId = `${examCode}-${String(count).padStart(4,'0')}`;
  
  console.log('candidateId: ', candidateId);

  // 시험 신청 정보 insert
  await pool.query(`insert into examinee_applies (exam_id, user_id, candidate_id) values (?,?,?)`, [examInfo.exam_id, examineeInfo.user_id, candidateId]);

  res.json({ examInfo: examInfo, examineeInfo: examineeInfo, candidateId: candidateId});
};
