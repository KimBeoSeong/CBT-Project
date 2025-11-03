import { html } from "../utils/index.js";

/**
 * 단답형 문제 UI
 * @param {QuestionBank} question
 * @returns {string}
 */
export const ShortAnswerUI = (question) => html`
  <div class="question short-answer">
    <p class="question-text">${question.question_text}</p>
    <input
      type="text"
      name="q${question.bank_id}"
      placeholder="정답을 입력하세요"
    />
  </div>
`;