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
        .map(
          (opt, i) => html`<li draggable="true" data-index="${i}">${opt}</li>`
        )
        .join("")}
    </ul>
    <p class="hint">※ 순서를 드래그하여 정렬하세요.</p>
  </div>
`;