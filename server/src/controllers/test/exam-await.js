import { pool } from "../../libs/mysql.js";
import { catchError } from "../../utils/index.js";

/**
 * 시험 응시 대기를 처리하는 컨트롤러
 * @type {RouterHandler}
 */
export const examAwait = async (req, res) => {
  const candidateId = req.session.candidateId;

  /** @type {[ExamSession[] & ExamineeApplies[]]} */
  const [rows] = await pool.query(
    /* sql */ `
    select exam_name, ea.exam_id, exam_start_time, exam_code
    from examinee_applies as ea
    left join exam_session as es on ea.exam_id = es.exam_id
    where ea.candidate_id = ?
  `,
    [candidateId]
  );

  if (rows.length === 0) {
    return res.status(404).send(catchError("응시 가능한 시험이 없습니다."));
  }

  const { exam_name, exam_code, exam_id, exam_start_time } = rows[0];
  res.render("test/exam-await", {
    examName: exam_name,
    examCode: exam_code,
    examId: exam_id,
    startTime: exam_start_time,
  });
};
