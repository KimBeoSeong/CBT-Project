import { parseISO, isAfter, compareAsc } from "date-fns";
import { examList } from "../../mocks/exam-list.js";

export const getExamsController = (req, res) => {
  const now = new Date();

  // 접수 종료일이 아직 안 지난 시험만 필터링
  const upcomingExams = examList
    .filter((exam) => isAfter(parseISO(exam.apply_end_date), now))
    .sort((a, b) =>
      compareAsc(parseISO(a.apply_start_date), parseISO(b.apply_start_date))
    );

  res.json({ success: true, data: upcomingExams });
};
