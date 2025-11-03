/**
 * 회원가입 폼 초기화 함수
 * 이메일 로드 이후 실행
 * @param {string} verifiedEmail
 */
export const initRegisterForm = (verifiedEmail) => {
  const id = document.querySelector("#id");
  const password = document.querySelector("#password");
  const reEnterPassword = document.querySelector("#reEnterPassword");
  const email = document.querySelector("#email");
  const username = document.querySelector("#username");
  const submitButton = document.querySelector("#submit-btn");
  const registerForm = document.querySelector("#registerForm");

  const fields = [id, password, reEnterPassword, email, username];

  const values = {
    id: "",
    password: "",
    reEnterPassword: "",
    email: verifiedEmail, // ✅ 서버에서 받은 이메일 반영
    username: "",
  };

  // ✅ 입력값 변경 이벤트
  fields.forEach((field) => {
    const key = field.id;
    field.addEventListener("input", (e) => {
      values[key] = e.target.value;
      const omitted = Object.values(values).some((v) => !v);
      submitButton.disabled =
        omitted || password.value !== reEnterPassword.value;
    });
  });

  // ✅ 폼 제출 이벤트
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(new FormData(e.target));
    const { reEnterPassword, ...registerData } = formData;

    // email은 사용자가 수정할 수 없으므로 verifiedEmail로 덮어쓰기
    registerData.email = verifiedEmail;

    const response = await fetch("/auth/register", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(registerData),
    }).then((res) => res.json());

    alert(response.message);

    if (response.success) location.href = "/pages/login";
  });
}
