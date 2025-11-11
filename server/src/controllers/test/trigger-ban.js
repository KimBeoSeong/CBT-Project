// @ts-check

import { logger } from "../../libs/winston.js";
import { pool } from "../../libs/mysql.js";
import { checkBan } from "../../services/test/check-ban.js";
import { updateBanResult } from "../../services/test/update-ban-result.js";
import { destroySession } from "../../libs/express-session.js";

/**
 * @typedef {Object} ResponseBody
 * @property {boolean} success
 * @property {string} type
 * @property {string} message
 * @property {string} [status]
 */

/**
 * 수험생의 퇴출(차단)을 트리거하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {Promise<any>}
 */
export const triggerBan = async (req, res) => {
  try {
    const candidateId = req.session?.candidateId;

    if (!candidateId) {
      return res.status(401).json({
        success: false,
        type: "AUTH_ERROR",
        redirect: '/exams/login'
      });
    }

    // 현재 상태 조회
    const { status } = await checkBan(candidateId);

    if (status !== "banned") {
      return res.status(200).json({
        success: true,
        type: "NORMAL",
      });
    }

    await destroySession(req);

    await updateBanResult(candidateId);

    logger.info(`Candidate ${candidateId} has been banned by admin.`);

    return res.status(200).json({
      success: true,
      type: "BANNED",
      redirect: '/exams/login',
    });
  } catch (err) {
    if (err instanceof Error) {
      logger.error("Failed to trigger ban:", err.message || err);
      res.status(500).json({
        success: false,
        type: "SERVER_ERROR",
      });
    }
  }
};
