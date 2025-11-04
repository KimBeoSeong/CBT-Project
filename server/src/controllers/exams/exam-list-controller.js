import { formatDate } from "date-fns";
import { examList } from '../../mocks/exam-list.js';

import { pool } from "../../libs/mysql.js";

export const examListController = async (req, res) => {
  // 시험 목록(초안(draft) 제외)
  const [examList] = await pool.query("select * from exam_session where status != 'draft' order by exam_start_time desc");

  // datetime 형태 포맷
  for (const ee of examList) {
    ee.apply_start_date = formatDate(new Date(ee.apply_start_date), "yyyy-MM-dd HH:mm");
    ee.apply_end_date = formatDate(new Date(ee.apply_end_date), "yyyy-MM-dd HH:mm");
    ee.exam_start_time = formatDate(new Date(ee.exam_start_time), "yyyy-MM-dd HH:mm");
    ee.exam_end_time = formatDate(new Date(ee.exam_end_time), "yyyy-MM-dd HH:mm");
  }
  
  res.json({ examList: examList });
};

export const applyCheckController = async (req, res) => {
  const { user } = req.body;

  const [applyExamList] = await pool.query(`select * from examinee_applies where user_id = (select user_id from examinee_user where id = ?)`, [user.id])

  res.json({ applyExamList: applyExamList });

}

