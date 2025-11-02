import { formatDate } from "date-fns";
import { examList } from '../../mocks/exam-list.js';

import { pool } from "../../libs/mysql.js";
import { examList } from "../../mocks/exam-list.js";

export const examListController = async (req, res) => {
<<<<<<< HEAD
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
=======
  console.log(console.log.toString())
  // const [rows] = await pool.query("select * from exam");
  const examAll = examList
  console.log('examAll: ', examAll)
  

  // datetime 형태 포맷
  for (const ee of examAll) {
    ee.apply_start_date = formatDate(new Date(ee.apply_start_date), "yyyy-MM-dd HH:mm");
    ee.apply_end_date = formatDate(new Date(ee.apply_end_date), "yyyy-MM-dd HH:mm");
    ee.exam_start_time = formatDate(new Date(ee.exam_start_time), "yyyy-MM-dd HH:mm");
    ee.exam_end_time = formatDate(new Date(ee.exam_end_time), "yyyy-MM-dd HH:mm");
  }
  
  res.json({ data: examAll });
>>>>>>> origin/feature/examApply
};
