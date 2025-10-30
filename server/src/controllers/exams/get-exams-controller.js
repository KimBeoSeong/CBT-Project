import { compareAsc, isAfter, parseISO } from "date-fns";

import { examList } from "../../mocks/exam-list.js";

export const getExamsController = (req, res) => {
  const upcomingExams = examList
    .filter((exam) => isAfter(parseISO(exam.apply_end_date), now))
    .sort((a, b) =>
      compareAsc(parseISO(a.apply_start_date), parseISO(b.apply_end_date))
    );

  res.json({ success: true, data: upcomingExams });
};