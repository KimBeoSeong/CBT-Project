import crypto from 'crypto';
import { sendAuthCode } from '../../libs/nodemailer.js';
import { redis } from '../../libs/redis.js';
import { logger } from '../../libs/winston.js';

/**
 * 입력한 이메일에 대한 요청을 처리하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const emailController = async (req, res) => {
  try {
    const { email } = req.body;

    const code = crypto.randomInt(100000, 999999).toString();

    // 6자리 코드를 이메일로 전송
    await sendAuthCode(email, code);

    await redis.setex(`email:${email}`, 300, code);

    res.status(200).json({ success: true, message: '인증 코드가 전송되었습니다.' });
  } catch (err) {
    logger.error(err.message || err);
    res.status(500).json({ success: false, message: '메일 전송 실패' });
  }
};