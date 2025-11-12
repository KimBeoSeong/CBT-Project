import { errorMessage } from "../../data/error-message.js";
import { pool } from "../../libs/mysql.js"

/**
 * 회원 정보를 가져오는 서비스
 * @param {string} userId 
 * @returns {Promise<{ profile: ExamineeUser | null }>}

 */
export const getMemberProfile = async (userId) => {
  try {
    /** @type {ExamineeUser} */
    const [rows] = await pool.query(/* sql */`
      SELECT username, status, email
      FROM examinee_user where user_id = ?
    `, [userId]);

    if (!rows.length) return { profile: null };

    return { profile: rows[0] };
  } catch (err) {
    console.error("getMemberProfile 오류:", err);
    throw new Error(errorMessage.SERVER_ERROR);
  }
}