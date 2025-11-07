// /public/js/socket.js
import { io } from "https://cdn.socket.io/4.8.1/socket.io.esm.min.js";

export const socket = io("http://localhost:8080", {
  transports: ["websocket"],
  reconnection: true,
  reconnectionAttempts: 5,
  timeout: 3000,
});

socket.on("connect", () => console.log("✅ Connected:", socket.id));
socket.on("disconnect", (reason) => console.warn("⚠️ Disconnected:", reason));
socket.on("connect_error", (err) => console.error("❌ Connection error:", err.message));
