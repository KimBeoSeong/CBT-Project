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
    case "submitted": return "제출 완료";
    case "not_tested": return "미응시";
    default: return "미정";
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