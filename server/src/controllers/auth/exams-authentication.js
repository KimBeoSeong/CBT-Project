import { pool } from "../../libs/mysql.js";

/**
 * 수험생의 수험번호 인증을 처리하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const examAuthentication = async (req, res) => {
  try {
    const { candidate_id } = req.body;

    if (!candidate_id) {
      return res.status(400).render("exam-login", {
        success: false,
        message: "지원자 ID를 입력해주세요.",
      });
    }

    const [rows] = await pool.query(
      /* sql */ `
      SELECT 
          eu.username,
          es.exam_name,
          NOW() AS exam_date
      FROM examinee_applies AS ea
      JOIN examinee_user AS eu 
          ON ea.user_id = eu.user_id
      JOIN exam_session AS es 
          ON ea.exam_id = es.exam_id
      WHERE ea.candidate_id = ?;
      `,
      [candidate_id]
    );

    if (rows.length > 0) {
      req.session.candidateId = candidate_id;
      const detectedIp = req.context?.get?.("ip-address") || req.ip || "unknown";
      console.log(candidate_id)
      const sql = `SELECT application_id FROM examinee_applies WHERE candidate_id = ?`;
      const [rows2] = await pool.query(sql, [candidate_id]);

      if (rows2.length > 0) {
        const applicationId = rows2[0].application_id;
        console.log("application_id:", applicationId);
        let createStatus = `INSERT into exam_status (application_id, ip_address) values (?, ?)`
        await pool.query(createStatus, [applicationId, detectedIp])

        return res.render("test/examineeLogin.html", {
          candidate: rows[0],
          candidate_id: candidate_id,
          loggedIn: true,
        });
      }
      
    } else {
      return res.status(400).render("test/examineeLogin.html", {
        success: false,
        message: "수험번호가 일치하지 않습니다",
      });
    }
  } catch (error) {
    console.error("examAuthentication 오류:", error);
    return res.status(500).render("test/examineeLogin.html", {
      success: false,
      message: "서버 오류가 발생했습니다.",
    });
  }
};
