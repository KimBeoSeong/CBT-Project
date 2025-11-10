import { pool } from "../../libs/mysql.js";

/**
 * 모든 시험 정보를 불러오는 서비스 (필터 + 정렬 포함)
 * @param {object} options
 * @param {number} [options.limit=10]
 * @param {number} [options.offset=0]
 * @param {string} [options.status] - 'not_tested' | 'in_progress' | 'tested'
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
    // 필터 동적 조건 구성
    const where = [];
    const params = [];

    if (subject_type) {
      where.push("subject_type = ?");
      params.push(subject_type);
    }

    // 응시 상태 필터
    if (status) {
      if (status === "not_tested") where.push("NOW() < exam_start_time");
      else if (status === "in_progress")
        where.push("NOW() BETWEEN exam_start_time AND exam_end_time");
      else if (status === "tested") where.push("NOW() > exam_end_time");
    }

    const whereClause = where.length ? "WHERE " + where.join(" AND ") : "";

    // 전체 개수
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM exam_session ${whereClause}`,
      params
    );

    // 실제 데이터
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
        ORDER BY exam_start_time ${sort.toUpperCase() === "ASC" ? "ASC" : "DESC"}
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
