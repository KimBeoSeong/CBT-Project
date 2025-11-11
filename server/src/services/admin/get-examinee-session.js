import { pool } from "../../libs/mysql.js";

/**
 * @typedef {Object} ExamineeStatus
 * @property {number} session_id
 * @property {number} user_id
 * @property {string} candidate_id
 * @property {string} username
 * @property {string} ip_address
 * @property {'normal' | 'suspicious' | 'banned'} status
 */

/**
 * 시험별 응시자 세션 상태를 조회
 * @param {string} examId - 시험 고유 번호
 * @returns {Promise<ExamineeStatus[]>}
 */
export const getExamineeSession = async (examId) => {
  /** @type {[ExamineeStatus[], import('mysql2').FieldPacket[]]} */
  const [rows] = await pool.query(/* sql */ `
    SELECT
      es.session_id,
      ea.user_id,
      ea.candidate_id,
      ea.test_status,
      eu.username,
      es.ip_address,
      es.status
    FROM examinee_applies AS ea
    JOIN examinee_user AS eu 
      ON ea.user_id = eu.user_id
    LEFT JOIN exam_status AS es 
      ON ea.application_id = es.application_id 
    WHERE ea.exam_id = ?
    ORDER BY eu.user_id DESC;
  `, [examId]);

  return rows;
};
