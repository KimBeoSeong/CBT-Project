import express from "express";
import nunjucks from "nunjucks";

const app = express();

const env = nunjucks.configure("src/views", {
  express: app,
  watch: true,
  autoescape: true,
});

env.addFilter('testStatusLabel', (status) => {
  switch (status) {
    case "not_tested": return "응시 전";
    case "finished": return "응시 완료";
    case "banned": return "퇴출";
    default: return "미응시";
  }
})

/**
 * 🧩 상태값 한글 변환 필터 등록
 */
env.addFilter("statusLabel", (status) => {
  switch (status) {
    case "in_progress": return "응시 중";
    case "finished": return "제출 완료";
    case "not_tested": return "미응시";
    case "banned": return "퇴출";
    default: return "응시 전";
  }
});

/**
 * 합격여부 한글 변환
 */
env.addFilter("passedLabel", (passed) => {
  switch (passed) {
    case 0: return "불합격";
    case 1: return "합격";
    default: return "미정";
  }
});

/**
 * 시험 응시 상태
 */
env.addFilter('examStatus', (status) => {
  switch (status) {
    case "not_tested": return "응시 전";
    case "in_progress": return "응시 중";
    case "tested": return "종료";
  }
});


/**
 * 시험 응시 상태
 */
env.addFilter('examStatus', (status) => {
  switch (status) {
    case "not_tested": return "응시 전";
    case "in_progress": return "응시 중";
    case "tested": return "종료";
  }
});

env.addFilter("bannedLabel", (status) => {
  switch (status) {
    case "active": return "X";
    case "banned": return "O";
  }
});

/**
 * 🕓 날짜 포맷 필터도 같이 등록 (선택)
 */
env.addFilter("formatTime", (value) => {
  if (!value) return "-";
  const date = new Date(value);
  const pad = (n) => n.toString().padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())} `
       + `${pad(date.getHours())}:${pad(date.getMinutes())}`;
});

env.addFilter("formatDate", (value) => {
  if (!value) return "-";
  const date = new Date(value);
  const pad = (n) => n.toString().padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`
});

env.addFilter("formatDateTime", (value) => {
  if (!value) return "-";
  const date = new Date(value);
  const pad = (n) => n.toString().padStart(2, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
});

env.addFilter('getTime', (value) => {
  if (!value) return "-";
  const date = new Date(value);
  const pad = (n) => n.toString().padStart(2, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
});

env.addFilter('subjectLabel', (value) => {
  switch (value) {
    case "subject1": return "정보처리기사";
    case "subject2": return "컴퓨터활용능력";
    case "subject3": return "정보보안기사";
    case "subject4": return "웹디자인개발기능사";
    case "subject5": return "워드프로세서";
    default: return '해당 없음';
  }
});

export default app;