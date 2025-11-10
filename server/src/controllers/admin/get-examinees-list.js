import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";
import { loadExaminees } from "../../services/admin/load-examinees.js";
import { catchError } from "../../utils/index.js";

/**
 * 수험생 목록을 가져오는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const getExamineesList = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 10;
    const page = Math.max(1, Number(req.query.page) || 1);
    const offset = (page - 1) * limit;

    // 이름 혹은 이메일 검색 쿼리
    const search = req.query.search;

    /**
     * true: 블랙리스트만 조회 (status = 'banned')
     * false: 모두 조회
     */
    const blacklist = req.query.blacklist || "false";

    const { total, examinees } = await loadExaminees(
      limit,
      offset,
      search,
      blacklist
    );
    const totalPages = Math.ceil(total / limit);

    res.render("admin/examinees-list", {
      title: "수험생 목록",
      total,
      examinees,
      page,
      totalPages,
      limit,
      search,
      blacklist,
    });
  } catch (err) {
    logger.error(err.message || err);
    res.status(500).send(catchError(err.message));
  }
};
