import { io } from "https://cdn.socket.io/4.8.1/socket.io.esm.min.js";

const socket = io("http://localhost:8080");

export const triggerTimer = (examSession) => {
  const timerDisplay = document.getElementById("timer");

  socket.on("connect", () => {
    console.log("✅ Connected to server!");
    // 서버에 시험 시간 전달
    socket.emit("join-exam", {
      exam_start_time: examSession.exam_start_time,
      exam_end_time: examSession.exam_end_time,
    });
  });

  // 서버로부터 남은 시간 수신
  socket.on("exam-timer", ({ formatted }) => {
    timerDisplay.textContent = `남은 시간: ${formatted}`;
  });

  // 종료 알림
  socket.on("exam-finished", ({ message }) => {
    console.log(message);
    timerDisplay.textContent = message;
    alert(message);
  });
}
