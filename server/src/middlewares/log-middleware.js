import { logger } from "../libs/winston.js";

/**
 * 수험생 행동 로그 기록 미들웨어 팩토리
 * @param {ExamineeLog['event_type']} eventType - 이벤트 유형
 */
export const logMiddleware = (eventType) => {
  /**
   * @param {import('express').Request} req
   * @param {import('express').Response} res
   * @param {import('express').NextFunction} next
   */
  return async (req, res, next) => {
    try {
      const examId = req.params?.examId;
      const userId = req.session?.user?.userId;

      const xff = req.headers["x-forwarded-for"];
      const ipAddress = Array.isArray(xff)
        ? xff[0].trim()
        : typeof xff === 'string'
        ? xff.split(",")[0].trim()
        : req.ip || req.socket.remoteAddress || null;

      if (!userId) {
        logger.warn("⚠️ 로그 기록 실패: 세션 정보 없음");
        return next();
      }

      await pool.query(
        `INSERT INTO examinee_logs 
         (exam_id, user_id, application_id, event_type, ip_address)
         VALUES (?, ?, ?, ?, ?)`,
        [
          examId,
          userId,
          applicationId,
          eventType,
          ipAddress,
        ]
      );

      next(); // 다음 컨트롤러로 이동
    } catch (err) {
      logger.error("logMiddleware error:", err);
      next(); // 로깅 실패 시에도 요청 흐름 유지
    }
  };
};
