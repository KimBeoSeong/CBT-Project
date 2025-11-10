import { format } from "date-fns";
import { pool } from "../../libs/mysql.js";
// import { getExamineeInfo } from "../admin/get-examinee-info.js";
import { examList } from "../../mocks/exam-list.js";
import { catchError } from "../../utils/index.js";

/**
 * 시험 세부사항을 가져오는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const getExamDetail = async (req, res) => {
  try {
    const examId = Number(req.params.id) || 1
    const page = Number(req.query?.page) || 1;
    const limit = Number(req.query?.limit) || 5;
    const offset = (page - 1) * limit;
   
    //DB조회
    const [rows] = await pool.query("SELECT*FROM exam_session WHERE exam_id = ?", [examId])

    if (rows.length === 0 ) {
      return res.status(404).json({ error: "해당 시험은 존재하지 않습니다" })
    }

    const exam = rows[0]
    const examtime = (exam.exam_end_time - exam.exam_start_time)/1000/60

    const [examinees] = await pool.query(
      "SELECT*FROM examinee_applies WHERE exam_id = ? limit ? offset ?",
      [examId,limit,offset]
    )

    const [countRows] = await pool.query(
      "SELECT COUNT(*) AS count FROM examinee_applies WHERE exam_id =?",
      [examId]
    )

    const total = countRows[0].count
    const totalPages = Math.ceil(total / limit)
    
    res.render("admin/exam-detail",{
      exam,
      examtime,
      examinees,
      page,
      limit,
      totalPages
    })
  }
  catch (err) {
    console.error("시험 세부정보 불러오기 오류:", err);
    res.send(catchError('시험 상세 불러오기 실패'));
  }
}

//날짜 포맷처리
    // exam.exam_date = format(new Date(exam.exam_date),"yyyy-mm-dd HH:mm")
    // exam.apply_start_date = format(new Date(exam.apply_start_date), "yyyy-MM-dd HH:mm")
    // exam.apply_end_date = format(new Date(exam.apply_end_date), "yyyy-MM-dd HH:mm")

    //ajx 요청에 json 응답

// 신청 시험
/*   const examId = req.query.examNo
  const examInfo = examList.filter(e => e.exam_id == examId)
  console.log(examInfo[0])

  examInfo[0].apply_start_date = formatDate(new Date(examInfo[0].apply_start_date), "yyyy-MM-dd HH:mm");
  examInfo[0].apply_end_date = formatDate(new Date(examInfo[0].apply_end_date), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_start_time = formatDate(new Date(examInfo[0].exam_start_time), "yyyy-MM-dd HH:mm");
  examInfo[0].exam_end_time = formatDate(new Date(examInfo[0].exam_end_time), "yyyy-MM-dd HH:mm"); */

