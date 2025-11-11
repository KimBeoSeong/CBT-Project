// @ts-check

import { pool } from "../../libs/mysql.js";

/**
 * 수험생 정보를 불러오는 서비스 (검색 + 블랙리스트 필터 포함)
 * @param {number} [limit=10] - 가져올 데이터 개수
 * @param {number} [offset=0] - 건너뛸 데이터 개수
 * @param {string} [keyword=''] - 검색어(이름 or이메일)
 * @param {boolean} [banned=false] - 블랙리스트만 보기 체크 여부
 * @return {Promise<{ total: number, examinees: ExamineeUser[] }>}
 */
export const loadExaminees = async (limit, offset, keyword, banned) => {
  try {
    if(keyword || banned){
      var [[{ total }]] = /** @type {[[{ total: number }]]} */ (
        await pool.query(
          /* sql */
          `
          SELECT COUNT(*) AS total
          FROM examinee_user
          WHERE
            (? = '' OR username LIKE CONCAT('%', ?, '%') OR email LIKE CONCAT('%', ?, '%'))
            AND (? = FALSE OR status = 'banned')
          `,
          [keyword, keyword, keyword, banned]
        )
      );
  
      var [examinees] = /** @type {[ExamineeUser[]]} */ (
        await pool.query(
          /* sql */ 
          `
          SELECT *
          FROM examinee_user
          WHERE
            (? = '' OR username LIKE CONCAT('%', ?, '%') OR email LIKE CONCAT('%', ?, '%'))
            AND (? = FALSE OR status = 'banned')
          ORDER BY created_at 
          DESC LIMIT ? OFFSET ?
          `,
          [keyword, keyword, keyword, banned, limit, offset]
        )
      );
    }else{
      var [[{ total }]] = /** @type {[[{ total: number }]]} */ (
        await pool.query(
          /* sql */
          `SELECT COUNT(*) AS total FROM examinee_user`
        )
      );
  
      var [examinees] = /** @type {[ExamineeUser[]]} */ (
        await pool.query(
          /* sql */ `
          SELECT user_id, id, username, email, status, created_at 
          FROM examinee_user
          ORDER BY created_at 
          DESC LIMIT ? OFFSET ?
        `,
          [limit, offset]
        )
      );
    }

    return { total, examinees };
  } catch (err) {
    console.error("loadExaminees error:", err);
    throw new Error("수험생 목록을 불러오는데 실패했습니다.");
  }
};
