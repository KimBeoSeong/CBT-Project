// src/socket/index.js

import { io } from "../server.js";
import { handleExamTimer } from "./timer.js";

/**
 * 소켓 서버 연결 함수
 * @param {string} eventName - 소켓 이벤트 이름
 * @param {(socket: import("socket.io").Socket) => void} handler - 이벤트 핸들러
 */
export const connectSocket = (eventName, handler) => {
  io.on(eventName, handler);
};

/**
 * @param {import("socket.io").Socket} socket
 */
export const socketHandler = (socket) => {
  console.log("✅ 클라이언트 연결됨:", socket.id);

  socket.on("join-exam", ({ exam_start_time, exam_end_time }) => {
    const examStart = new Date(exam_start_time);
    const examEnd = new Date(exam_end_time);

    handleExamTimer(socket, examStart, examEnd);
  });

  socket.on("disconnect", () => {
    clearInterval(counter);
    console.log("❌ 연결 해제:", socket.id);
  });
};
