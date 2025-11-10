import { loadingDots } from "../components/loading-dot.js";

const codeField = document.querySelector("#code-field");

const sendCodeBtn = document.querySelector('#send-code-btn');

document.querySelector("#email-form").addEventListener("submit", async (e) => {
  try {
    e.preventDefault();

    sendCodeBtn.innerHTML = loadingDots;

    const emailForm = Object.fromEntries(new FormData(e.target));

    const response = await fetch("/auth/email", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(emailForm),
    });

    const result = await response.json();

    alert(result.message);

    if (!result.success) return;

    const codeForm = /* html */ `
      <form id='code-form'>
        <label for='code'>인증코드</label>
        <input type='text' name='code' />
        <input type='hidden' name='email' value='${emailForm.email}' />
        <button type='submit'>확인</button>
      </form>
    `;

    codeField.style.display = "inline-block";

    codeField.innerHTML = codeForm;
  } catch (err) {
    console.error(err);
    alert('서버 오류가 발생했습니다. 나중에 다시 시도해주세요.');
  } finally {
    sendCodeBtn.innerHTML = `인증코드 보내기`;
  }
});
