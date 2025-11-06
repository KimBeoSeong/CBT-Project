// src/services/exams/exam-status.js

/**
 * @typedef {Object} Exam
 * @property {string | Date} apply_start_date
 * @property {string | Date} apply_end_date
 */

/**
 * 단일 시험의 상태 계산 함수
 * @param {Exam} exam
 * @param {Date} [now=new Date()]
 * @returns {string} 상태 라벨
 */
export function getExamStatusLabel(exam, now = new Date()) {
  const start = new Date(exam.apply_start_date);
  const end = new Date(exam.apply_end_date);

  if (now < start) return ["준비 중", 'preparing'];
  if (now >= start && now <= end) return ["접수 중", 'published'];
  if (now > end) return ["종료됨", 'closed'];
  return ["미정", 'unknown'];
}

/**
 * 여러 시험 목록에 상태 라벨을 매핑하는 함수
 * @param {Exam[]} exams
 * @param {Date} [now=new Date()]
 * @returns {Exam[]} 상태 라벨이 추가된 새 배열
 */
export function attachExamStatusLabels(exams, now = new Date()) {
  return exams.map((exam) => ({
    ...exam,
    statusLabel: getExamStatusLabel(exam, now)[0],
    status: getExamStatusLabel(exam, now)[1],
  }));
}
