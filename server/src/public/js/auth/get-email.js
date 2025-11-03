/**
 * @typedef {Object} EmailResponseBody
 * @property {boolean} success
 * @property {string} message
 * @property {string} [email]
 */

import { initRegisterForm } from "./register.js";

(async () => {
  try {
    const res = await fetch("/auth/get-email", {
      method: "GET",
      credentials: "include", // ✅ 세션 쿠키 포함
    });

    /** @type {EmailResponseBody} */
    const { success, email, message } = await res.json();

    if (!success || !email) {
      alert("이메일 정보 없음: " + message);
      location.href = "/pages/auth";
      return;
    }

    // ✅ 이메일 주입
    const emailInput = document.querySelector("#email");
    if (emailInput) emailInput.value = email;

    // ✅ 폼 초기화 로직을 이메일 주입 이후에 실행
    initRegisterForm(email);
  } catch (err) {
    alert(err.message || err);
    console.error("이메일 응답 처리 중 오류:", err);
    location.href = "/pages/auth";
  }
})();
