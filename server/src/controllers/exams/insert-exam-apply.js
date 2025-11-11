import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

/**
 * 신청 정보를 생성하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const insertExamApply = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const { examId, userId, examCode } = req.body;

    // ✅ 필수값 유효성 검사
    if (!examId || !userId || !examCode) {
      return res.status(400).json({
        success: false,
        message: "유효하지 않은 요청입니다.",
      });
    }

    // ✅ 중복 응시 신청 방지
    const [duplicate] = await conn.query(/* sql */
      `SELECT 1 FROM examinee_applies WHERE exam_id = ? AND user_id = ?`,
      [examId, userId]
    );
    
    if (duplicate.length > 0) {
      return res.status(400).json({
        success: false,
        message: "이미 해당 시험에 신청되어 있습니다.",
      });
    }
    
    // 현재 시험에 신청된 수험생 수 조회
    const [rows] = await conn.query(/* sql */
      `SELECT COUNT(*) AS count FROM examinee_applies WHERE exam_id = ?`,
      [examId]
    );
    
    const count = rows[0].count + 1;
    if(count > 1){
      console.log("신청인원 초과");
      return res.json( {error: "limit"} );
    }
    
    const candidateId = `${examCode}-${String(count).padStart(4, "0")}`;
    
    // ✅ 트랜잭션 시작
    await conn.beginTransaction();

    // examinee_applies insert
    const [info] = await conn.query(/* sql */
      `INSERT INTO examinee_applies (exam_id, user_id, candidate_id) 
       VALUES (?, ?, ?)`,
      [examId, userId, candidateId]
    );

    // exam_status insert (외래키 연동)
    await conn.query(/* sql */
      `INSERT INTO exam_status (application_id)
       VALUES (?)`,
      [info.insertId]
    );

    await conn.commit();

    res.json({
      success: true,
      candidateId,
    });
  } catch (err) {
    await conn.rollback(); // 롤백으로 데이터 일관성 유지
    logger.error(`Exam application error: ${err.message || err}`);
    res.status(500).json({
      success: false,
      message: "서버 에러가 발생했습니다. 다시 시도해주세요.",
    });
  } finally {
    conn.release();
  }
};
