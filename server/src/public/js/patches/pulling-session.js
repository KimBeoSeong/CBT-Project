import { fetchExamineeData } from "./fetch-examinee.js";
import { examineeStore } from "../stores/examinee-store.js";
import { formatDate, html } from "../utils/index.js";
import { banExaminee } from "./ban-examinee.js";
import { renderExaminee } from "../components/render-examinee.js";

const splitMap = {
  normal: "#normal-list",
  banned: "#ban-list",
  suspicious: "#suspicious-list",
};

const examId = window.location.pathname.split("/").pop();

/**
 * 테이블 렌더링
 * @param {Record<'normal' | 'banned' | 'suspicious', any[]>} dataMap
 */
const renderTables = (dataMap) => {
  Object.entries(dataMap).forEach(([category, items]) => {
    const tableBody = document.querySelector(splitMap[category]);
    if (!tableBody) return;

    tableBody.innerHTML = ""; // 기존 행 초기화
    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      const row = renderExaminee(item, category);
      fragment.appendChild(row);
    });

    tableBody.appendChild(fragment);
  });
};

/**
 * 데이터 로드 및 주기적 갱신
 */
fetchExamineeData(examId);
setInterval(() => fetchExamineeData(examId), 2000);

/**
 * store 업데이트 이벤트 수신
 */
document.addEventListener("examinee:update", (e) => {
  const allData = e.detail; // rows 전체

  // ✅ category별로 분리
  const categorized = {
    suspicious: allData.filter((v) => v.category === "suspicious"),
    banned: allData.filter((v) => v.category === "banned"),
    normal: allData.filter((v) => v.category === "normal"),
  };
  renderTables(categorized);
});
