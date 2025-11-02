/**
 * 문제 수정폼 이동을 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
import { pool } from "../../libs/mysql.js";
import { readJsonFile } from "../../utils/index.js";

export const modifyForm = async (req, res) => {
  try {
    const [rows] = await pool.query(`SELECT * FROM exam_q WHERE qname = ?`, [
      req.params.qname,
    ]);
    const md = rows[0];
    const data = await readJsonFile(md.qname);
    res.render("questions/modifyForm.html", {
      md,
      data,
      nowpage: req.params.nowpage,
    });
  } catch (err) {
    console.log(" 수정폼 로드 실패:", err.message);
    res.status(404).send("해당 파일을 찾을 수 없습니다.");
  }
};
