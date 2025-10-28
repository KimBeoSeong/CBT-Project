import nodemailer from "nodemailer";
import { config } from "#config/index.js";

export const mailer = nodemailer.createTransport({
  service: config.NODEMAILER_SERV || "gmail",
  auth: {
    user: config.NODEMAILER_USER,
    pass: config.NODEMAILER_PASS,
  },
});

/**
 * @param {string} to
 * @param {string} code
 * @return {import('nodemailer').SendMailOptions}
 */
const mailOption = (to, code) => {
  return {
    from: `CBT ThinkBetter <${config.NODEMAILER_USER}>`,
    to,
    subject: "CBT 인증 코드 발송",
    text: `인증코드: ${code}`,
  };
};

/**
 * 인증 코드 메일 전송
 * @param {string} to
 * @param {string} code
 */
export const sendAuthCode = async (to, code) =>
  await mailer.sendMail(mailOption(to, code));
