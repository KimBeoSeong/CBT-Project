import { logger } from "../../libs/winston.js";
import { redis } from "../../libs/redis.js";

/**
 * 이메일 인증코드를 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const codeController = async (req, res) => {
  try {
    const { code, email } = req.body;

    const storedCode = await redis.get(`email:${email}`);
    if (!storedCode) {
      return res
        .status(404)
        .json({ success: false, message: "인증 실패: 인증 코드 만료" });
    }

    if (storedCode !== code) {
      return res
        .status(401)
        .json({ success: false, message: "인증 실패: 인증 코드 불일치" });
    }

    await redis.del(`email:${email}`);

    req.session.email = email;
    console.log(req.email);

    res.status(200).json({ success: true, message: '인증 완료 🎉' });
  } catch (err) {
    logger.error(err.message || err);
    res.status(200).json({ success: false, message: '서버 에러... 다시 시도바람' });
  }
};
