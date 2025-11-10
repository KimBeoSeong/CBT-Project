import express from "express";
import nunjucks from "nunjucks";

const app = express();

const env = nunjucks.configure("src/views", {
  express: app,
  watch: true,
  autoescape: true,
});

/**
 * 🧩 상태값 한글 변환 필터 등록
 */
env.addFilter("statusLabel", (status) => {
  switch (status) {
    case "active": return "응시 중";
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
 * 계정 상태 한글 변환
 */
env.addFilter("bannedLabel", (status) => {
  switch (status) {
    case "active": return "활성";
    case "banned": return "정지";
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

export default app;