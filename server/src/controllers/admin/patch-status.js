import { getExamineeSession } from '../../services/admin/get-examinee-session.js';

/**
 * 2초 간격 주기적으로 세션 요청을 처리하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const patchStatus = async (req, res) => {
  try {
    const examId = req.params.examId;
    const result = await getExamineeSession(examId);
    res.json({ success: true, data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "수험생 세션 불러오기 실패" });
  }
}