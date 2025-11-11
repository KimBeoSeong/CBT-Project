import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";
import { loadExaminees } from "../../services/admin/load-examinees.js";
import { catchError } from "../../utils/index.js";

/**
 * 수험생 목록을 가져오는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} Response
 */
export const getExamineesList = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 10;
    const page = Math.max(1, Number(req.query.page) || 1);
    const keyword = req.query.keyword || '';
    const banned = (req.query.banned == 'true') ? true : false;
    const offset = (page - 1) * limit;

    const { total, examinees } = await loadExaminees(limit, offset, keyword, banned);
    const totalPages = Math.ceil(total / limit);

    res.render("admin/examinees-list", {
      title: "수험생 목록",
      total,
      examinees,
      page,
      totalPages,
      limit,
      keyword,
      banned,
    });
  } catch (err) {
    logger.error(err.message || err);
    res.status(500).send(catchError(err.message));
  }
};
