import { pool } from "../../libs/mysql.js";

/**
 * 수험생 차단 여부를 확인하는 서비스
 * @param {string} candidateId - 수험번호
 * @returns {Promise<{ status: 'normal' | 'suspicious' | 'banned' }>}
 */
export const checkBan = async (candidateId) => {
  try {
    const [rows] = await pool.query(
      /* sql */ `
      SELECT es.status
      FROM examinee_applies ea
      JOIN exam_status es 
        ON ea.application_id = es.application_id
      WHERE ea.candidate_id = ?
      LIMIT 1
    `,
      [candidateId]
    );

    // 결과가 없으면 기본 상태 'normal' 반환
    const status = rows.length > 0 ? rows[0].status : "normal";
    return { status };
  } catch (err) {
    console.error("checkBan error:", err);
    throw new Error("응시 상태 확인 실패");
  }
};
