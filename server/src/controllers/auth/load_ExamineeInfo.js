import { pool } from "../../libs/mysql.js";

export const loadExamineeInfo = async (req, res) => {
  try {
    let userId = req.session.user.userId
    //let userId = 7
    const [rows] = await pool.query(
      
      "SELECT username, status FROM examinee_user  where user_id = ?", [userId]
    );
    // console.log(rows);

    //res.json(rows)
    return rows
    
  } catch (err) {
    
    ///res.status(500).json({ error: "데이터 조회 실패" });
    return `DB 조회 오류: ${err.message}`;
  }
};