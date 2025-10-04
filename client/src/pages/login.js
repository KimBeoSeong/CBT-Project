import { api } from "../services/api";

const loginForm = document.getElementById("login-form");

// Submit authentication information and get token from server
loginForm?.addEventListener("submit", async (e) => {
  try {
    e.preventDefault();

    const studentCode = document.getElementById("student-code")?.value;
    const birthday = document.getElementById("birthday")?.value;

    console.log(studentCode, birthday);

    const response = await api.post("login", { 
      json: { studentCode, birthday } 
    }).json();

    if (!response.token) throw new Error('인증 오류');
    localStorage.setItem('token', response.token);
  } catch (err) {
    if (err instanceof Error) return console.error(err.message);

    console.error('서버 오류');
  }
});
