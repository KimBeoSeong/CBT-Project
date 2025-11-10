import { pool } from "../../libs/mysql.js";

export const deleteExamDetail = async (req, res) => {
  try {
    const examId = req.params.id
    const [rr] = await pool.query("DELETE FROM exam_questions WHERE exam_id =?",[examId])
    const [result] = await pool.query("DELETE FROM exam_session WHERE exam_id =?",[examId])

    if(result.affectedRows === 0){
      return res.status(404).send({error :"해당시험을 찾을 수 없습니다"})
    }
    res.send({message:"시험이 삭제 되었습니다"})

  } catch (err) {
    console.error("삭제 중 오류 발생:", err);
    res.status(500).send("삭제 중 오류가 발생했습니다.");
  }
};
