// src/socket/timer.js
import { format } from "date-fns";

/**
 * 서버 기준 타이머
 * @param {import("socket.io").Socket} socket - 소켓 인스턴스
 * @param {Date} examStart - 시험 시작 시각
 * @param {Date} examEnd - 시험 종료 시각
 */
export const handleExamTimer = (socket, examStart, examEnd) => {
  const startTime = examStart.getTime();
  const endTime = examEnd.getTime();

  let started = false;
  const interval = setInterval(() => {
    const now = Date.now();

    // 아직 시험이 시작되지 않았을 때
    if (now < startTime) {
      const waitSeconds = Math.floor((startTime - now) / 1000);
      socket.emit("exam-timer", {
        status: "waiting",
        remaining: waitSeconds,
        formatted: `시험 시작까지 ${waitSeconds}초`,
      });
      return;
    }

    // 시험이 시작된 시점
    if (!started) {
      started = true;
      socket.emit("exam-started", { message: "시험이 시작되었습니다!" });
    }

    const remaining = Math.max(0, Math.floor((endTime - now) / 1000));

    // 종료 시간 계산
    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = Math.floor(remaining % 60);

    socket.emit("exam-timer", {
      status: "running",
      remaining,
      formatted: `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
        2,
        "0"
      )}:${String(seconds).padStart(2, "0")}`,
    });

    // 시험이 끝났을 경우
    if (remaining <= 0) {
      clearInterval(interval);
      socket.emit("exam-finished", {
        status: "finished",
        message: "시험이 종료되었습니다.",
      });
    }
  }, 1000);

  // 연결 해제 시 인터벌 정리
  socket.on("disconnect", () => clearInterval(interval));
};
