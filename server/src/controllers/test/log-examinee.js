import { pool } from "../../libs/mysql.js";

/**
 * 수험생이 문항 이동 시 IP 변화 감지 및 로깅 (트랜잭션 버전)
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const logExaminee = async (req, res) => {
  const connection = await pool.getConnection(); // 개별 연결
  try {
    const detectedIp = req.ipAddress;
    const { questionNumber, applicationId } = req.body;

    if (!applicationId) {
      connection.release();
      return res
        .status(400)
        .json({ success: false, message: "applicationId 누락" });
    }

    await connection.beginTransaction(); // 🚀 트랜잭션 시작

    // 최근 기록 조회
    const [records] = await connection.query(
      /* sql */ `
      SELECT ip_address 
      FROM exam_status 
      WHERE application_id = ? 
      FOR UPDATE
    `,
      [applicationId]
    );

    const lastIp = records.length > 0 ? records[0].ip_address : null;

    // IP 변경 감지 시 상태 변경
    if (lastIp && detectedIp !== lastIp) {
      await connection.query(
        /* sql */ `
        UPDATE exam_status 
        SET status = 'suspicious' 
        WHERE application_id = ? AND status != 'banned'
      `,
        [applicationId]
      );
    }

    // 문항 이동 로그 기록
    await connection.query(
      /* sql */ `
      INSERT INTO examinee_log (application_id, page_at, ip_address)
      VALUES (?, ?, ?)
    `,
      [applicationId, questionNumber, detectedIp]
    );

    // IP 갱신
    await connection.query(
      /* sql */ `
      UPDATE exam_status 
      SET ip_address = ?
      WHERE application_id = ?
    `,
      [detectedIp, applicationId]
    );

    await connection.commit(); // ✅ 모든 쿼리 성공 시 커밋
    connection.release();

    res.status(200).json({ success: true });
  } catch (err) {
    console.error("❌ logExaminee 트랜잭션 오류:", err);
    await connection.rollback(); // ❌ 실패 시 롤백
    connection.release();
    res.status(500).json({ success: false, message: "로깅 중 서버 오류 발생" });
  }
};
