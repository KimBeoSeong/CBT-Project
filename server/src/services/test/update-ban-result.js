// @ts-check
import { pool } from "../../libs/mysql.js";

/**
 * 퇴출 처리된 수험생의 시험 결과를 업데이트하는 서비스
 * @param {string} candidateId - 수험생 고유 수험번호
 * @returns {Promise<{ success: boolean, affected: number }>}
 */
export const updateBanResult = async (candidateId) => {
  try {
    const [result] = /** @type {import("mysql2").OkPacketParams[]} */ (
      await pool.query(
        /* sql */ `
      UPDATE examinee_applies ea
      INNER JOIN exam_status es
        ON ea.application_id = es.application_id
      SET 
        es.status = 'banned',
        es.score = 0,
        es.passed = 0,
        ea.test_status = 'banned'
      WHERE ea.candidate_id = ?
    `,
        [candidateId]
      )
    );

    return {
      success: /** @type {number} */ (result.affectedRows) > 0,
      affected: /** @type {number} */ (result.affectedRows),
    };
  } catch (err) {
    console.error("updateBanResult error:", err);
    throw new Error("수험생의 퇴출 처리에 실패했습니다.");
  }
};
