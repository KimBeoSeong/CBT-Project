import { compareAsc, format, isAfter, parseISO } from "date-fns";

import { examList } from "../../mocks/exam-list.js";

const formatDate = (isoString) =>
  format(parseISO(isoString), "yyyy-MM-dd HH:mm", { locale: ko });

export const getExamsController = (req, res) => {
  const upcomingExams = examList
    .filter((exam) => isAfter(parseISO(exam.apply_end_date), now))
    .sort((a, b) =>
      compareAsc(parseISO(a.apply_start_date), parseISO(b.apply_end_date))
    ).map((exam) => ({
      ...exam,
      apply_start_date: formatDate(exam.apply_start_date),
      apply_end_date: formatDate(exam.apply_end_date),
      exam_start_time: formatDate(exam.exam_start_time),
      exam_end_time: formatDate(exam.exam_end_time),
    }));

  res.json({ success: true, data: upcomingExams });
};