const questionType = {
  multiple: '객관식',
  subjective: '단답형',
  array: '배열형'
}

/**
 * @param {Object[]} questions 
 * @returns 
 */
export const questionCard = (questions) => {
  return questions.length > 0 ? (
    questions.map((q) => /* html */`
      <div 
        class="question-card"
        data-bank-id="${q.qBank_id}"
        data-score="${q.qScore}"
      >
        <h1>${q.qBank_id}</h1>
        <h4>${q.title}</h4>
        <p>${questionType[q.qType] || '해당 없음'} | ${q.qScore}점</p>
      </div>
    `).join('')
  ) : `<p>등록된 문제가 없습니다.</p>`;
};