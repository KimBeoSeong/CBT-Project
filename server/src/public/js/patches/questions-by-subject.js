document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("subjectType");
  const questionBank = document.getElementById("questionBank");

  /**
   * 문제은행을 불러오는 함수
   * @param {string} subject
   */
  const loadQuestionBank = async (subject) => {
    if (!subject) return;
    questionBank.innerHTML = "<p>문제 목록을 불러오는 중...</p>";

    try {
      const res = await fetch(
        `/exams/searchExamQuestion?subject=${encodeURIComponent(subject)}`
      );
      const html = await res.text();
      questionBank.innerHTML = html;
    } catch (err) {
      console.error(err);
      questionBank.innerHTML = "<p>문제 목록을 불러오지 못했습니다.</p>";
    }
  };

  // ✅ 셀렉트 변경 시 이벤트 트리거
  select.addEventListener("change", (e) => {
    loadQuestionBank(e.target.value);
  });

  // ✅ 페이지 첫 로드 시 subject1 기본 로딩
  const defaultValue = select.value || "subject1";
  select.value = defaultValue;
  loadQuestionBank(defaultValue);
});
