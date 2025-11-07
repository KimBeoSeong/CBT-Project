import { socket } from "./socket.js";

/**
 * @param {ExamSession} examSession
 * @param {string} examId
 */
export const triggerTimer = (examSession, examId) => {
  const timerDisplay = document.getElementById("timer");

  socket.off("exam-timer");
  socket.off("exam-finished");

  socket.emit("join-exam", {
    exam_start_time: examSession.exam_start_time,
    exam_end_time: examSession.exam_end_time,
  });

  // 시험 대기 중 남은 시간 표시
  socket.on("exam-timer", ({ formatted, status }) => {
    timerDisplay.textContent = `남은 시간: ${formatted}`;
  });

  // 시험 종료
  socket.on("exam-finished", ({ message }) => {
    timerDisplay.textContent = message;
    alert(message);
  });

  window.addEventListener("beforeunload", () => {
    socket.disconnect();
  });
};
