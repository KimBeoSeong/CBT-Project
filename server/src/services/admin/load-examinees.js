import { pool } from "../../libs/mysql.js";

/**
 * 수험생 정보를 불러오는 서비스
 * @param {number} [limit=10] - 가져올 데이터 개수
 * @param {number} [offset=0] - 건너뛸 데이터 개수
 * @return {Promise<{ total: number, examinees: ExamineeUser[] }>}
 */
export const loadExaminees = async (limit, offset) => {
  try {
    const [[{ total }]] = /** @type {[[{ total: number }]]} */ (
      await pool.query(
        /* sql */
        `SELECT COUNT(*) AS total FROM examinee_user`
      )
    );

    const [examinees] = /** @type {[ExamineeUser[]]} */ (
      await pool.query(
        /* sql */ `
        SELECT user_id, id, username, email, status, created_at 
        FROM examinee_user
        ORDER BY user_id 
        ASC LIMIT ? OFFSET ?
      `,
        [limit, offset]
      )
    );

    return { total, examinees };
  } catch (err) {
    console.error("loadExaminees error: ", err);
    throw new Error("수험생 목록을 불러오는데 실패했습니다.");
  }
};
