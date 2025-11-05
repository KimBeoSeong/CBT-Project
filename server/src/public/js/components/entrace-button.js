const STATUS = {
  waiting: "입장하기",
  progress: "시험 시작",
  ended: "종료됨",
};

/**
 * 시간 분기에 따라 버튼 텍스트 및 스타일 렌더링
 * @param {string} startTime
 * @param {string} endTime
 * @returns {string} HTML 버튼 문자열
 */
export const entraceButton = (startTime, endTime) => {
  const now = new Date();

  const start = new Date(startTime);
  const end = new Date(endTime);
  const beforeEntry = new Date(
    start.getTime() - 30 * 60 * 1000
  );

  const state = [
    {
      key: "waiting",
      condition: now >= beforeEntry && now < start,
      class: "btn-waiting",
    },
    {
      key: "progress",
      condition: now >= start && now <= end,
      class: "btn-active",
    },
    { 
      key: "ended", 
      condition: now > end, 
      class: "btn-ended",
     },
  ].find((s) => s.condition);

  return `
    <button 
      class="exam-btn ${state.class}" 
    >
      ${STATUS[state.key]}
    </button>
  `;
};
