import { format } from "date-fns";
import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

/**
 * 수험생 퇴출 처리 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const registerOnBan = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const sessionId = Number(req.params.sessionId);
    const userId = Number(req.params.userId);

    if (!sessionId || isNaN(sessionId)) {
      return res
        .status(400)
        .json({ success: false, message: "잘못된 세션 ID입니다." });
    }

    const now = format(new Date(), "yyyy-MM-dd HH:mm:ss");

    // 트랜잭션 시작
    await connection.beginTransaction();

    // ✅ 1. session_id에 해당하는 시험 상태 존재 여부 확인
    const [sessionCheck] = await connection.query(
      /* sql */ `
        SELECT COUNT(*) AS count 
        FROM exam_status es
        INNER JOIN examinee_applies ea ON es.application_id = ea.application_id
        WHERE es.session_id = ?
      `,
      [sessionId]
    );

    if (sessionCheck[0].count === 0) {
      await connection.rollback();
      return res
        .status(404)
        .json({ success: false, message: "해당 세션을 찾을 수 없습니다." });
    }

    // ✅ 2. exam_status + examinee_applies 퇴출 처리
    const [updateExamStatus] = await connection.query(
      /* sql */ `
        UPDATE exam_status es
        INNER JOIN examinee_applies ea ON es.application_id = ea.application_id
        SET 
          es.status = 'banned',
          ea.test_status = 'banned',
          es.score = 0
        WHERE es.session_id = ?
      `,
      [sessionId]
    );

    // ✅ 3. examinee_user 상태 업데이트
    if (userId && !isNaN(userId)) {
      await connection.query(
        /* sql */ `
          UPDATE examinee_user 
          SET status = 'banned', updated_at = ?
          WHERE user_id = ?
        `,
        [now, userId]
      );
    }

    await connection.commit();

    res.json({
      success: true,
      message: "퇴출 처리 완료",
      sessionId,
      userId,
      bannedAt: now,
      affected: updateExamStatus.affectedRows,
    });
  } catch (err) {
    await connection.rollback();
    logger.error(`퇴출 처리 중 오류: ${err.message || err}`);
    res
      .status(500)
      .json({ success: false, message: "서버 오류가 발생했습니다." });
  } finally {
    connection.release();
  }
};
