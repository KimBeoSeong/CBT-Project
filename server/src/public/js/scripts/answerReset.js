document.getElementById("reset-button").addEventListener("click", () => {
      // localStorage에서 답안 삭제
      localStorage.removeItem("answers");

      // 화면에 표시된 답안 초기화
      const answerElements = document.querySelectorAll("[id^='qq_']");
      answerElements.forEach(el => {
        el.innerHTML = " "; // 기본값으로 표시
      });

      alert("모든 답안이 초기화되었습니다.");
    });