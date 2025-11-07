// src/socket/timer.js
import { formatTime } from "../utils/index.js";

/**
 * 서버 기준 타이머
 * @param {import("socket.io").Socket} socket - 소켓 인스턴스
 * @param {Date} examStart - 시험 시작 시각
 * @param {Date} examEnd - 시험 종료 시각
 */
export const handleTimer = (socket, examStart, examEnd) => {
  const startTime = examStart.getTime();
  const endTime = examEnd.getTime();
  let hasStarted = false; // ✅ 각 소켓별 상태로 이동

  const sendTime = () => {
    const now = Date.now();

    if (now < startTime) {
      const waitSeconds = Math.floor((startTime - now) / 1000);
      socket.emit("exam-timer", {
        status: "waiting",
        formatted: `시험 시작까지 ${waitSeconds}초`,
      });
      return;
    }

    if (now > startTime && now < endTime) {
      const remaining = Math.floor((endTime - now) / 1000);
      const hours = Math.floor(remaining / 3600);
      const minutes = Math.floor((remaining % 3600) / 60);
      const seconds = Math.floor(remaining % 60);

      socket.emit("exam-timer", {
        status: "running",
        formatted: [hours, minutes, seconds].map(formatTime).join(":"),
      });
      return;
    }

    if (now >= endTime) {
      clearInterval(interval);
      socket.emit("exam-finished", {
        status: "finished",
        message: "시험이 종료되었습니다.",
      });
    }
  };

  const interval = setInterval(sendTime, 1000);
  sendTime();

  socket.on("disconnect", () => clearInterval(interval));
};
