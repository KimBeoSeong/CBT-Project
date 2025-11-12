import { pool } from "../../libs/mysql.js";

/**
 * @typedef {Object} ExamineeStatus
 * @property {number} session_id
 * @property {number} user_id
 * @property {string} candidate_id
 * @property {string} username
 * @property {string} ip_address
 * @property {'normal' | 'suspicious' | 'banned'} status
 * @property {string} page_at
 */

/**
 * 시험별 응시자 세션 상태 조회 (가장 최근 로그만)
 * @param {string} examId - 시험 고유 번호
 * @returns {Promise<ExamineeStatus[]>}
 */
export const getExamineeSession = async (examId) => {
  /** @type {[ExamineeStatus[], import('mysql2').FieldPacket[]]} */
  const [rows] = await pool.query(
    /* sql */ `
    SELECT
      es.session_id,
      ea.user_id,
      ea.candidate_id,
      ea.test_status,
      eu.username,
      es.ip_address,
      el.page_at,
      es.status
    FROM examinee_applies AS ea
    JOIN examinee_user AS eu 
      ON ea.user_id = eu.user_id
    LEFT JOIN exam_status AS es 
      ON ea.application_id = es.application_id
    LEFT JOIN (
      SELECT 
        application_id,
        page_at,
        ROW_NUMBER() OVER (PARTITION BY application_id ORDER BY created_at DESC) AS rn
      FROM examinee_log
    ) AS el
      ON el.application_id = ea.application_id
      AND el.rn = 1
    WHERE ea.exam_id = ?
    ORDER BY eu.user_id DESC;
  `,
    [examId]
  );

  return rows;
};
