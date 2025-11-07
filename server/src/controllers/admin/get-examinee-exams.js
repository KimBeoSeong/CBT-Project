import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";

export const getExamineeExams = async (req, res) => {
    const userId = req.session?.user?.userId;

  // 수험생 시험 목록
  let [examineeExams] = 
  await pool.query(`SELECT 
                        ea.application_id,
                        ea.user_id,
                        ea.exam_id,
                        ea.candidate_id,
                        ea.applied_at,
                        es.score,
                        es.passed,
                        es.test_status,
                        ex.subject_type,
                        ex.exam_name,
                        ex.exam_start_time,
                        eu.username
                    FROM examinee_applies AS ea
                    LEFT JOIN exam_status AS es
                        ON ea.application_id = es.application_id
                    LEFT JOIN exam_session AS ex
                        ON ea.exam_id = ex.exam_id
                    LEFT JOIN examinee_user AS eu
                        ON ea.user_id = eu.user_id
                    WHERE ea.user_id = ?;`, [userId]);

  return examineeExams;
};
