import { formatDate } from "date-fns";
import { examList } from '../../mocks/exam-list.js';

import { pool } from "../../libs/mysql.js";

export const examListController = async (req, res) => {
  // const [rows] = await pool.query("select * from exam");

  console.log(examList);

  const data = examList.map(({ exam_start_time, ...rest }) => ({
    exam_date: formatDate(new Date(exam_start_time), 'yyyy.MM.dd'),
    ...rest
  }));


  // datetime 형태 포맷
  // for (const ee of rows) {
  //   ee.exam_date = formatDate(new Date(ee.exam_date), "yyyy-MM-dd HH:mm");
  // }

  res.json({ data });
};
