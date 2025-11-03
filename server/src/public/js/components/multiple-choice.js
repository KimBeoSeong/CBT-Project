import { html } from "../utils/index.js";

/**
 * 객관식 문제 UI
 * @param {QuestionBank} question
 * @returns {string}
 */
export const MultipleChoiceUI = (question) => html`
  <div class="question multiple-choice">
    <p class="question-text">${question.question_text}</p>
    <ul class="options">
      ${(question.options ?? [])
        .map(
          (opt, i) => html`
            <li>
              <label>
                <input
                  type="radio"
                  name="q${question.bank_id}"
                  value="${opt}"
                />
                ${String.fromCharCode(65 + i)}. ${opt}
              </label>
            </li>
          `
        )
        .join("")}
    </ul>
  </div>
`;