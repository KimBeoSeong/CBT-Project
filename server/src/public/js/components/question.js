/**
 * @typedef {Pick<QuestionBank, 'question_type'>} QuestionType
 */

/**
 * HTML 템플릿 유틸리티
 * @param {TemplateStringsArray} strings 
 * @param  {...any} values 
 * @returns {string}
 */
export const html = (strings, ...values) =>
  strings.map((s, i) => s + (values[i] ?? "")).join("");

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
                <input type="radio" name="q${question.bank_id}" value="${opt}" />
                ${String.fromCharCode(65 + i)}. ${opt}
              </label>
            </li>
          `
        )
        .join("")}
    </ul>
  </div>
`;

/**
 * 단답형 문제 UI
 * @param {QuestionBank} question 
 * @returns {string}
 */
export const ShortAnswerUI = (question) => html`
  <div class="question short-answer">
    <p class="question-text">${question.question_text}</p>
    <input type="text" name="q${question.bank_id}" placeholder="정답을 입력하세요" />
  </div>
`;

/**
 * 배열형 문제 UI
 * @param {QuestionBank} question 
 * @returns {string}
 */
export const ArrangementUI = (question) => html`
  <div class="question arrangement">
    <p class="question-text">${question.question_text}</p>
    <ul class="arrangement-options">
      ${(question.options ?? [])
        .map((opt, i) => html`<li draggable="true" data-index="${i}">${opt}</li>`)
        .join("")}
    </ul>
    <p class="hint">※ 순서를 드래그하여 정렬하세요.</p>
  </div>
`;

/**
 * 문제 유형에 따라 적절한 UI를 매핑하는 함수
 * @param {QuestionBank} question 
 * @returns {string}
 */
export const renderQuestionUI = (question) => {
  switch (question.question_type) {
    case "multiple_choice":
      return MultipleChoiceUI(question);
    case "short_answer":
      return ShortAnswerUI(question);
    case "arrangement":
      return ArrangementUI(question);
    default:
      return html`<p>지원하지 않는 문제 유형입니다.</p>`;
  }
};
