import { pool } from "../../libs/mysql.js";

/**
 * 수험생이 문항 이동을 할 때마다 IP 변화 감지 및 로깅 처리
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const logExaminee = async (req, res) => {
  try {
    const detectedIp = req.context?.get?.("ip-address") || req.ip || "unknown";
    const { questionNumber, applicationId } = req.body;

    if (!applicationId) {
      return res
        .status(400)
        .json({ success: false, message: "applicationId 누락" });
    }

    // 최근 기록 조회
    const [records] = await pool.query(
      /* sql */ `
      SELECT ip_address 
      FROM examinee_log 
      WHERE application_id = ? 
      ORDER BY created_at DESC 
      LIMIT 1
    `,
      [applicationId]
    );

    const lastIp = records.length > 0 ? records[0].ip_address : null;

    console.log(detectedIp, lastIp)

    // IP가 변경된 경우만 상태 갱신
    if (lastIp && detectedIp !== lastIp) {
      await pool.query(
        /* sql */ `
        UPDATE exam_status 
        SET status = 'suspicious' 
        WHERE application_id = ?
      `,
        [applicationId]
      );
    }

    // 문항 이동 로그 기록
    await pool.query(
      /* sql */ `
      INSERT INTO examinee_log (application_id, page_at, ip_address)
      VALUES (?, ?, ?)
    `,
      [applicationId, questionNumber, detectedIp]
    );

    await pool.query(
      /* sql */ `
      update exam_status set ip_address = ? where application_id = ?
    `,
      [detectedIp, applicationId]
    );

    res.status(200).json({ success: true });
  } catch (err) {
    console.error("❌ logExaminee error:", err);
    res.status(500).json({ success: false, message: "로깅 중 서버 오류 발생" });
  }
};
