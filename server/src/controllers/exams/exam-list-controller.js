import { loadAllExams } from "../../services/admin/load-all-exams.js";

/**
 * 관리자 시험 목록 조회를 처리하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const loadExamList = async (req, res) => {
  try {
    const page = Number(req.query?.page) || 1;
    const limit = Number(req.query?.limit) || 10;
    const offset = (page - 1) * limit;

    const status = req.query?.status || ""; // not_tested, in_progress, tested
    const sort = req.query?.sort || "desc"; // asc, desc
    const subject_type = req.query?.subject_type || "";

    const { examList, total } = await loadAllExams({
      limit,
      offset,
      status,
      sort,
      subject_type,
    });

    const totalPages = Math.ceil(total / limit);

    res.render("admin/admin-examlist", {
      examList,
      total,
      page,
      limit,
      totalPages,
      status,
      sort,
      subject_type,
    });
  } catch (err) {
    console.error("loadExamList error:", err);
    res.status(500).send("시험 목록을 불러오는데 실패했습니다.");
  }
};
