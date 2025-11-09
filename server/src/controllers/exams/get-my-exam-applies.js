import { pool } from "../../libs/mysql.js";

export const getMyExamApplies = async (req, res) => {
  const userId = req.session?.user?.userId;

  const [response] = await pool.query(`
    SELECT 
      application_id,
      ea.exam_id,
      es.exam_name AS examName,
      es.exam_start_time AS examStartDate,
      ea.candidate_id AS candidateId,
      ea.test_status AS testStatus
    FROM examinee_applies ea
    JOIN exam_session es ON ea.exam_id = es.exam_id
    WHERE user_id = ?
  `, [userId]);

  // console.log(response)

  return response;

  //res.json({ data: response, message: '신청 결과 가져오기 성공' });
}