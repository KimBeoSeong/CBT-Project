import { errorMessage } from "../../data/error-message.js";
import { pool } from "../../libs/mysql.js";

/**
 * 수험생의 시험 신청 및 응시 내역을 가져오는 서비스
 * @param {string} userId
 * @returns {Promise<{ appliedExams: ExamineeApplies[], testedExams: ExamineeApplies[] }>}
 */
export const getAppliedExam = async (userId) => {
  try {
    /** @type {[ExamineeApplies[]]} */
    const [appliedExams] = await pool.query(
      /* sql */ `
      SELECT
        ea.application_id,
        ea.candidate_id, 
        ea.test_status, 
        ea.applied_at,
        es.exam_start_time,
        es.exam_name,
        es.subject_type
      FROM 
        examinee_applies AS ea
      JOIN 
        exam_session AS es ON ea.exam_id = es.exam_id
      WHERE 
        ea.user_id = ? 
        AND ea.test_status = 'not_tested'
    `,
      [userId]
    );

    /** @type {[ExamineeApplies[]]} */
    const [testedExams] = await pool.query(
      /* sql */ `
      SELECT
        ea.application_id,
        ea.candidate_id, 
        ea.test_status, 
        ese.exam_name,
        ese.subject_type,
        ese.exam_start_time,
        est.score,
        est.passed
      FROM 
        examinee_applies ea
      JOIN
        exam_session ese ON ea.exam_id = ese.exam_id
      JOIN
        exam_status est ON ea.application_id = est.application_id
      WHERE 
        ea.user_id = ? 
        AND ea.test_status != 'not_tested'
    `,
      [userId]
    );

    return { appliedExams, testedExams };
  } catch (err) {
    console.error("getAppliedExam 오류:", err);
    throw new Error(errorMessage.SERVER_ERROR);
  }
};
