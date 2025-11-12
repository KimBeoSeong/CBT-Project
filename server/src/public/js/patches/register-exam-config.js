// src/public/js/patches/register-exam-config.js
import { fetchExamRegister } from "./fetch-exam-register.js";

const form = document.querySelector("#examRegisterForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const payload = Object.fromEntries(formData.entries());

  // 문제 ID 배열
  const questions = Array.from({ length: 20 }, (_, i) => Number(payload[`question${i + 1}`]))
    .filter((n) => !isNaN(n));

  // 시험 시간 계산
  const duration = Number(payload.examTime) || 60; // 분 단위
  const startTime = new Date(payload.examTakenDate);
  const endTime = new Date(startTime.getTime() + duration * 60 * 1000);

  // MySQL DATETIME 형식 변환
  const formatDateTime = (date) => {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset)
    .toISOString()
    .slice(0, 19)
    .replace("T", " ");
  };

  const examData = {
    examName: payload.examName,
    subjectType: payload.subjectType,
    applyStartDate: `${String(payload.applyStartDate)} 00:00:00`,
    applyEndDate: `${String(payload.applyEndDate)} 23:59:59`,
    examStartTime: formatDateTime(startTime),
    examEndTime: formatDateTime(endTime),
    questions,
  };

  try {
    const result = await fetchExamRegister(examData);

    if (result.success) {
      alert("시험이 성공적으로 등록되었습니다.");
      window.location.href = "/admin/examlist";
    } else {
      alert(result.message || "시험 등록 중 오류가 발생했습니다.");
    }
  } catch (err) {
    console.error(err);
    alert("서버 요청 중 오류가 발생했습니다.");
  }
});
