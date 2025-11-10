// @ts-check

import { pool } from "../../libs/mysql.js";

/**
 * 수험생 정보를 불러오는 서비스 (검색 + 블랙리스트 필터 포함)
 * @param {number} [limit=10] - 가져올 데이터 개수
 * @param {number} [offset=0] - 건너뛸 데이터 개수
 * @param {string} [search] - 이름 또는 이메일 검색어
 * @param {boolean|string} [blacklist=false] - true면 퇴출 상태만 조회
 * @return {Promise<{ total: number, examinees: ExamineeUser[] }>}
 */
export const loadExaminees = async (limit = 10, offset = 0, search, blacklist = false) => {
  try {
    const where = [];
    const params = [];

    // 1️⃣ 블랙리스트 필터 (status = 'banned')
    if (blacklist === true || blacklist === "true") {
      where.push("status = 'banned'");
    }

    // 2️⃣ 이름/이메일 검색
    if (search) {
      where.push("(username LIKE ? OR email LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    // WHERE 절 동적 구성
    const whereClause = where.length ? "WHERE " + where.join(" AND ") : "";

    // 3️⃣ 총 개수 조회
    const [countRows] = /** @type {[{ total: number }[], any]} */ (
      await pool.query(
        `SELECT COUNT(*) AS total FROM examinee_user ${whereClause}`,
        params
      )
    );
    const total = countRows[0]?.total ?? 0;

    // 4️⃣ 실제 데이터 조회
    const [examinees] = /** @type {[ExamineeUser[], any]} */ (
      await pool.query(
        /* sql */ `
        SELECT user_id, id, username, email, status, created_at
        FROM examinee_user
        ${whereClause}
        ORDER BY user_id ASC
        LIMIT ? OFFSET ?
      `,
        [...params, limit, offset]
      )
    );

    return { total, examinees };
  } catch (err) {
    console.error("loadExaminees error:", err);
    throw new Error("수험생 목록을 불러오는데 실패했습니다.");
  }
};
