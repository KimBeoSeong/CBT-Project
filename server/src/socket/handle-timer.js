// src/socket/timer.js

import { formatTime } from "../utils/index.js";

/**
 * 서버 기준 타이머
 * @param {import("socket.io").Socket} socket - 소켓 인스턴스
 * @param {Date} examStart - 시험 시작 시각
 * @param {Date} examEnd - 시험 종료 시각
 */
export const handleTimer = (socket, examStart, examEnd) => {
    // 이후 매 1초마다 반복
  const startTime = examStart.getTime();
  const endTime = examEnd.getTime();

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

    const remaining = Math.max(0, Math.floor((endTime - now) / 1000));
    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = Math.floor(remaining % 60);

    socket.emit("exam-timer", {
      status: "running",
      formatted: [hours, minutes, seconds].map(formatTime).join(":"),
    });

    if (remaining <= 0) {
      clearInterval(interval);
      socket.emit("exam-finished", {
        status: "finished",
        message: "시험이 종료되었습니다.",
      });
    }
  };

  const interval = setInterval(sendTime, 1000);

  // ✅ 첫 호출 즉시 실행
  sendTime();

  socket.on("disconnect", () => clearInterval(interval));
};
