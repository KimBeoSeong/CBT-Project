// @ts-check

/** @type {HTMLButtonElement | null} */
const checkIdBtn = document.querySelector("#check-id");

/** @type {HTMLElement | null} */
const shortMessage = document.querySelector("#check-id-result");

/** @type {HTMLInputElement | null} */
const idInput = document.querySelector("#id");

checkIdBtn?.addEventListener("click", async () => {
  if (!idInput || !shortMessage) return;

  const userId = idInput.value.trim();

  if (!userId) {
    shortMessage.innerText = "아이디를 입력해주세요.";
    shortMessage.classList.add("error");
    return;
  }

  try {
    checkIdBtn.disabled = true;
    shortMessage.classList.remove("error", "success");

    const response = await fetch("/auth/check-id", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: userId }),
    });

    const data = /** @type {{ success: boolean; message: string }} */ (
      await response.json()
    );

    if (!data.success) shortMessage.classList.add("error");

    shortMessage.innerText = data.message;
  } catch (err) {
    console.error(err);
    alert("서버 오류가 발생했습니다. 나중에 다시 시도해주세요.");
  } finally {
    checkIdBtn.disabled = false;
    checkIdBtn.innerText = "중복 확인";
  }
});
