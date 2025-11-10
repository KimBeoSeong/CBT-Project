// @ts-check

import { pool } from "../../libs/mysql.js";

const statusMap = {
  not_tested: "NOW() < exam_start_time",
  in_progress: "NOW() BETWEEN exam_start_time AND exam_end_time",
  tested: "NOW() > exam_end_time",
};

/**
 * 모든 시험 정보를 불러오는 서비스 (필터 + 정렬 포함)
 * @param {object} options
 * @param {number} [options.limit=10]
 * @param {number} [options.offset=0]
 * @param {'not_tested' | 'in_progress' | 'tested'} [options.status] - 'not_tested' | 'in_progress' | 'tested'
 * @param {string} [options.sort='desc'] - 정렬 방향
 * @param {string} [options.subject_type] - 과목명
 */
export const loadAllExams = async ({
  limit = 10,
  offset = 0,
  status,
  sort = "desc",
  subject_type,
}) => {
  try {
    const where = [];
    const params = [];

    // 과목 필터
    if (subject_type) {
      where.push("subject_type = ?");
      params.push(subject_type);
    }

    // 응시 상태 필터
    if (status && statusMap[status]) {
      where.push(statusMap[status]);
    }

    const whereClause = where.length ? "WHERE " + where.join(" AND ") : "";

    // 정렬 방향 안전 처리
    const orderDirection = sort?.toLowerCase() === "asc" ? "ASC" : "DESC";

    // 총 개수 조회
    const [[{ total }]] = /** @type {[{ total: number }[], any]} */ (
      await pool.query(
        `SELECT COUNT(*) AS total FROM exam_session ${whereClause}`,
        params
      )
    );

    // 데이터 조회
    const [rows] = await pool.query(
      /* sql */ `
        SELECT *,
          CASE
            WHEN NOW() < exam_start_time THEN 'not_tested'
            WHEN NOW() BETWEEN exam_start_time AND exam_end_time THEN 'in_progress'
            WHEN NOW() > exam_end_time THEN 'tested'
          END AS status
        FROM exam_session
        ${whereClause}
        ORDER BY exam_start_time ${orderDirection}
        LIMIT ? OFFSET ?
      `,
      [...params, limit, offset]
    );

    return { examList: rows, total };
  } catch (err) {
    console.error("loadAllExams error:", err);
    throw new Error("시험 목록을 불러오는데 실패했습니다.");
  }
};
