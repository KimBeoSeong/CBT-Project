// src/public/js/patches/register-exam-config.js

import { fetchExamRegister } from "./fetch-exam-register.js";

const form = document.querySelector("#examRegisterForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  console.log(123);
  
  const formData = new FormData(e.target);
  const payload = Object.fromEntries(formData);

  // 문제 ID 배열 생성
  const questions = Array.from({ length: 20 }, (_, i) => payload[`question${i + 1}`])
    .filter(Boolean)
    .map(Number);

  // 시험 시간 계산
  const duration = Number(payload.examTime) || 60;
  const startTime = new Date(payload.examTakenDate);
  const endTime = new Date(startTime.getTime() + duration * 60 * 1000);

  const examData = {
    examName: payload.examName,
    subjectType: payload.subjectType,
    applyStartDate: payload.applyStartDate,
    applyEndDate: payload.applyEndDate,
    examStartTime: payload.examTakenDate,
    examEndTime: endTimeLocal.toLocaleString("sv-SE").replace(" ", "T"),
    questions,
  };

  const result = await fetchExamRegister(examData);

  // 등록 성공 시 리다이렉트
  if (result.success) {
    window.location.href = "/admin/examlist";
  }
});
