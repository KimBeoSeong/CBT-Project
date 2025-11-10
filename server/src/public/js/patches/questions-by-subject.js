import { questionCard } from "../components/question-card.js";
import { initQidScoring } from "./update-sum-score.js";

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
      const { subject: subjectType, questions } = await res.json();

      questionBank.innerHTML = questionCard(questions);

      initQidScoring();
    } catch (err) {
      console.error(err);
      questionBank.innerHTML = "<p>문제 목록을 불러오지 못했습니다.</p>";
    }
  };

  select.addEventListener("change", (e) => {
    loadQuestionBank(e.target.value);
  });

  const defaultValue = select.value || "subject1";
  select.value = defaultValue;
  loadQuestionBank(defaultValue);
});
