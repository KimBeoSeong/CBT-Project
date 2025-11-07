import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";
import { attachExamStatusLabels } from "../../services/exams/exam-status.js";
import { getExamineeExams } from "../admin/get-examinee-exams.js";

export const getAllExams = async (req, res) => {
  try {
    const [rows] = await pool.query(/* sql */ `
      SELECT 
        exam_id, 
        exam_name, 
        subject_type,
        apply_start_date, 
        apply_end_date, 
        exam_start_time, 
        exam_end_time
      FROM exam_session
      ORDER BY apply_start_date DESC
    `);

    // 내 시험신청 목록
    const myApplies = await getExamineeExams(req);
    console.log(myApplies);
    
    // 신청 상태
    const now = new Date();
    const exams = rows.map((exam) => {
      const start = new Date(exam.apply_start_date);
      const end = new Date(exam.apply_end_date);

      let status = '';
      if(now >= start && now <= end){
        status = '신청하기';
        for (const ma of myApplies) {
          if(ma.exam_id == exam.exam_id){
            status = '신청완료';
          }
        }
      }else if(now < start){
        status = '접수 전';
      }else{
        status = '접수마감';
      }
      return{
        ...exam,
        status,
      }
    });

    // const exams = attachExamStatusLabels(rows);
    const user = req.session?.user || null;
    
    res.render("exams/exam-list", { exams, user });
  } catch (err) {
    logger.error("Get exams error", err);
    res.status(500).render("error", { message: "서버 오류가 발생했습니다." });
  }
};
