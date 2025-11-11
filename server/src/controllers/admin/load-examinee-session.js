import { pool } from '../../libs/mysql.js';
import { getExamineeSession } from '../../services/admin/get-examinee-session.js';
import { catchError } from '../../utils/index.js';

/**
 * 특정 시험에 해당하는 수험생들을 불러오는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const loadExamineeSession = async (req, res) => {
  try {
    const examId = req.params.examId;

    const result = await getExamineeSession(examId);

    res.render('admin/polling-session', { data: result, examId });
  } catch (err) {
    console.error(err);
    res.send(catchError('해당 시험 상세 로드 불가'));
  }
}