import { distroySession } from "../../libs/express-session.js";
import { logger } from "../../libs/winston.js";

/**
 * 이메일 존재여부 검증하고 응답으로 돌려주는 컨트롤러
 * 이메일 미 존재 시, 리다이렉트 필수
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const responseEmail = async (req, res) => {
  try {
    const email = req.session.email;
   
    if (!email) {
      await distroySession(req);
      return res.status(404).json({ success: false, message: "인증 정보 없음" });
    }

    return res.status(200).json({
      success: true,
      message: '이메일 도착함',
      email,
    });
  } catch {
    logger.error("responseEmail error:", err);
    return res.status(500).json({
      success: false,
      message: "서버 오류가 발생했습니다.",
    });
  }
};
