import { testList } from "../components/test-list.js";

const testContainer = document.querySelector("#test-section");
const searchInput = /** @type {HTMLInputElement} */ (document.querySelector("#search-content"));
const searchBtn = document.querySelector("#search-btn");

let previousHTML = "";
let currentQuery = ""; // 현재 검색어 저장용

/**
 * 시험 목록을 서버에서 불러오기
 * (검색어가 있으면 필터링)
 */
const updateTestList = async () => {
  try {
    const url = currentQuery
      ? `/admin/get-test?q=${encodeURIComponent(currentQuery)}`
      : "/admin/get-test";

    const response = await fetch(url, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) throw new Error("서버 응답 오류");
    if (response.status === 304) return;

    /** @type {{ data: ExamSession[] }} */
    const { data } = await response.json();

    const newHTML = testList(data);
    if (newHTML === previousHTML) return; // 변경 없으면 렌더 생략

    testContainer.innerHTML = newHTML;
    previousHTML = newHTML;
  } catch (err) {
    console.error("시험 목록 로딩 오류:", err);
  }
};

/**
 * 검색 버튼 이벤트 핸들러
 */
searchBtn?.addEventListener("click", async () => {
  const query = searchInput.value.trim();
  currentQuery = query; // 현재 검색어 갱신
  await updateTestList(); // 즉시 검색 결과 갱신
});

/**
 * Enter 키 입력 시 검색
 */
searchInput?.addEventListener("keydown", async (e) => {
  if (e.key === "Enter") {
    currentQuery = searchInput.value.trim();
    await updateTestList();
  }
});

/**
 * 초기 로딩 + 주기적 자동 갱신
 */
updateTestList();
setInterval(updateTestList, 5000);
