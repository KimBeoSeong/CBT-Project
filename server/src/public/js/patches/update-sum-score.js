/**
 * 문제 ID 입력 필드들의 합산 및 검증 로직 초기화
 * - 중복 / 잘못된 ID 감지
 * - 총점 자동 계산
 * - 총점이 100이 아니면 제출 버튼 비활성화
 *
 * @param {Object} options
 * @param {string} options.cardsContainer - 카드가 렌더되는 컨테이너 선택자
 * @param {string} options.inputSelector - 문제 ID 입력 필드 선택자
 * @param {string} options.totalSelector - 총점 표시 요소 선택자
 * @param {string} options.submitSelector - 제출 버튼 선택자
 * @param {boolean} [options.dedupe=true] - 중복 ID 합산 여부
 */
export function initQidScoring({
  cardsContainer = '#question-container',
  inputSelector = '.id-input',
  totalSelector = '#total-score',
  submitSelector = '#submit-btn',
  dedupe = true,
} = {}) {
  const container = document.querySelector(cardsContainer);
  const totalEl = document.querySelector(totalSelector);
  const submitBtn = document.querySelector(submitSelector);

  if (!container || !totalEl) return;

  /** 카드 DOM으로부터 ID→배점 인덱스 생성 */
  const buildScoreIndex = () => {
    const index = {};
    container.querySelectorAll('.question-card').forEach((card) => {
      const id = card.dataset.bankId?.trim();
      const score = Number(card.dataset.score);
      if (id && !Number.isNaN(score)) index[id] = score;
    });
    return index;
  };

  let scoreIndex = buildScoreIndex();

  /** 현재 입력칸들에서 ID 목록 수집 */
  const collectIds = () =>
    Array.from(document.querySelectorAll(inputSelector))
      .map((el) => el.value.trim())
      .filter(Boolean);

  /** ID별 입력 횟수 카운트 */
  const countOccurrences = (ids) =>
    ids.reduce((acc, id) => {
      acc[id] = (acc[id] || 0) + 1;
      return acc;
    }, {});

  /** 총점 계산 */
  const calculateTotalScore = (ids) => {
    const used = new Set();
    return ids.reduce((sum, id) => {
      const score = scoreIndex[id];
      if (typeof score !== 'number') return sum;
      if (dedupe && used.has(id)) return sum;
      used.add(id);
      return sum + score;
    }, 0);
  };

  /** 잘못된 입력 표시 (시각 피드백) */
  const applyInputWarnings = (inputs, seenCount) => {
    inputs.forEach((input) => {
      const id = input.value.trim();
      input.classList.remove('invalid', 'duplicate');
      input.removeAttribute('title');

      if (!id) return;
      if (!(id in scoreIndex)) {
        input.classList.add('invalid');
        input.title = '❌ 존재하지 않는 문제 ID입니다.';
      } else if (seenCount[id] > 1) {
        input.classList.add('duplicate');
        input.title = '⚠️ 이미 입력된 문제 ID입니다.';
      }
    });
  };

  /** 총점 UI 업데이트 및 버튼 상태 제어 */
  const updateUI = () => {
    const inputs = document.querySelectorAll(inputSelector);
    const ids = collectIds();
    const seenCount = countOccurrences(ids);
    const total = calculateTotalScore(ids);

    applyInputWarnings(inputs, seenCount);

    totalEl.textContent = String(total);

    // 총점 검증
    if (submitBtn) {
      if (total === 100) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('disabled');
      } else {
        submitBtn.disabled = true;
        submitBtn.classList.add('disabled');
      }
    }
  };

  /** 입력 이벤트 감시 */
  document.addEventListener('input', (e) => {
    if (e.target.matches(inputSelector)) updateUI();
  });

  /** 카드 목록 변경 감시 (비동기 로드 대응) */
  const observer = new MutationObserver(() => {
    scoreIndex = buildScoreIndex();
    updateUI();
  });
  observer.observe(container, { childList: true, subtree: true });

  /** 초기 렌더 */
  updateUI();
}
