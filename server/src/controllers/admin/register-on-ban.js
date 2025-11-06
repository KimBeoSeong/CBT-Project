import { format } from "date-fns";
import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

/**
 * 수험생 퇴출 처리 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const registerOnBan = async (req, res) => {
  try {
    const sessionId = Number(req.params.sessionId);
    const userId = Number(req.params.userId);

    if (!sessionId || isNaN(sessionId)) {
      return res.status(400).json({ success: false, message: "잘못된 세션 ID입니다." });
    }

    const now = format(new Date(), "yyyy-MM-dd HH:mm:ss");

    // ✅ 1. exam_status 퇴출 처리
    const [updateExamStatus] = await pool.query(
      /* sql */ `
        UPDATE exam_status 
        SET 
          test_status = ?, 
          score = ?, 
          correctly_answered = ?, 
          finished_at = ?
        WHERE session_id = ?
      `,
      ["banned", 0, 0, now, sessionId]
    );

    if (updateExamStatus.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "해당 세션을 찾을 수 없습니다." });
    }

    // ✅ 2. examinee_user 상태 업데이트
    if (userId && !isNaN(userId)) {
      await pool.query(
        /* sql */ `
          UPDATE examinee_user 
          SET status = ?
          WHERE user_id = ?
        `,
        ["banned", userId]
      );
    }

    res.json({
      success: true,
      message: "퇴출 처리 완료",
      sessionId,
      userId,
      bannedAt: now,
    });
  } catch (err) {
    logger.error(`퇴출 처리 중 오류: ${err.message || err}`);
    res.status(500).json({ success: false, message: "서버 오류가 발생했습니다." });
  }
};
