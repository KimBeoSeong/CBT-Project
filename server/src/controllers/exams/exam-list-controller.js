import { formatDate } from "date-fns";

import { pool } from "../../libs/mysql.js";
import { logger } from "../../libs/winston.js";

export const examListController = async (req, res) => {
  /** @type {[ExamSession[]]} */
  const [exams] = await pool.query(/* sql */`
    select * from exam_session
  `);

  // datetime 형태 포맷
  for (const ee of exams) {
    ee.apply_start_date = formatDate(new Date(ee.apply_start_date), "yyyy-MM-dd HH:mm");
    ee.apply_end_date = formatDate(new Date(ee.apply_end_date), "yyyy-MM-dd HH:mm");
    ee.exam_start_time = formatDate(new Date(ee.exam_start_time), "yyyy-MM-dd HH:mm");
    ee.exam_end_time = formatDate(new Date(ee.exam_end_time), "yyyy-MM-dd HH:mm");
  }
  
  res.json({ data: exams });
};
