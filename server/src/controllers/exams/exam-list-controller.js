import { formatDate } from "date-fns";
import { pool } from "../../libs/mysql.js";

export const examListController = async (req, res) => {
  /** @type {[ExamSession[]]} */
  const [exams] = await pool.query(/* sql */ `
    select * from exam_session
  `);

  // datetime 형태 포맷
  for (const ee of exams) {
    ee.apply_start_date = formatDate(
      new Date(ee.apply_start_date),
      "yyyy-MM-dd HH:mm"
    );
    ee.apply_end_date = formatDate(
      new Date(ee.apply_end_date),
      "yyyy-MM-dd HH:mm"
    );
    ee.exam_start_time = formatDate(
      new Date(ee.exam_start_time),
      "yyyy-MM-dd HH:mm"
    );
    ee.exam_end_time = formatDate(
      new Date(ee.exam_end_time),
      "yyyy-MM-dd HH:mm"
    );
  }

  console.log(exams);

  res.json({ data: exams });
};

export const applyCheckController = async (req, res) => {
  const { user } = req.body;

  const [applyExamList] = await pool.query(
    /* sql */`
    select * from examinee_applies where user_id = (select user_id from examinee_user where id = ?)`,
    [user.id]
  );

  res.json({ applyExamList: applyExamList });
};
