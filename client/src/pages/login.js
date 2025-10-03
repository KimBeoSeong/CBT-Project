import { api } from "../services/api";

const loginForm = document.getElementById("login-form");

loginForm?.addEventListener("submit", async (e) => {
  try {
    e.preventDefault();

    const studentCode = document.getElementById("student-code")?.value;
    const birthday = document.getElementById("birthday")?.value;

    console.log(studentCode, birthday);

    await api.post("login", { json: { studentCode, birthday } }).json();
  } catch (err) {
    
  }
});
