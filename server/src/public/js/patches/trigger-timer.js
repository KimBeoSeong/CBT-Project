// /public/js/trigger-timer.js
import { socket } from "./socket.js";

export const triggerTimer = (examSession) => {
  const timerDisplay = document.getElementById("timer");

  // 이전 리스너 제거 (중복 방지)
  socket.off("exam-timer");
  socket.off("exam-finished");

  socket.emit("join-exam", {
    exam_start_time: examSession.exam_start_time,
    exam_end_time: examSession.exam_end_time,
  });

  socket.on("exam-timer", ({ formatted }) => {
    timerDisplay.textContent = `남은 시간: ${formatted}`;
  });

  socket.on("exam-finished", ({ message }) => {
    timerDisplay.textContent = message;
    alert(message);
  });
};

window.addEventListener("beforeunload", () => {
  socket.disconnect();
});

