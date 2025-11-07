window.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("answers")) {
    const store = new Array(20).fill(null);
    localStorage.setItem("answers", JSON.stringify(store));
  }

  const totalQuestions = 20;

  let stored = JSON.parse(localStorage.getItem("answers") || "[]");
  console.log("저장된 상태:", stored);

  for (let i = 0; i < totalQuestions; i++) {
    const el = document.querySelector(`#qq_${i + 1}`);
    if (el) {
      const item = stored[i];

      // item이 객체라면 값만 추출
      if (item && typeof item === "object") {
        const value = Object.values(item)[0] ?? "";
        el.innerHTML = value;
      } else {
        el.innerHTML = item ?? "";
      }
    }
  }
});
