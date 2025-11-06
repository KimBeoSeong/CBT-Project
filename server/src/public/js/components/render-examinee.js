import { banExaminee } from "../patches/ban-examinee.js";
import { formatDate } from "../utils/index.js";

/**
 * 상태 텍스트 변환
 */
const translateStatus = (status) => ({
  active: "응시 중",
  submitted: "제출 완료",
  not_tested: "미응시",
  banned: "퇴출됨",
}[status] ?? "미정");

/**
 * 수험생 행 생성
 */
export const renderExaminee = (item, category) => {
  const tr = document.createElement("tr");
  tr.className = item.test_status;

  tr.innerHTML = /* html */`
    <td>${item.candidate_id}</td>
    <td>${item.username}</td>
    <td>${item.ip_address ?? "-"}</td>
    <td>${translateStatus(item.test_status)}</td>
    <td>
      <div class="progress-bar">
        <div class="progress-fill" style="width:${item.progress}%"></div>
        <span>${item.progress}%</span>
      </div>
    </td>
    <td>${formatDate(item.logged_in_at, "yyyy-MM-dd HH:mm")}</td>
    <td>
      ${category !== "banned"
        ? (/* html */`
          <button 
            class="ban-button"
            data-userid="${item.user_id}"
            data-sessionid="${item.session_id}"
          >퇴출</button>`)
        : /* html */`<p>종료</p>`}
    </td>
  `;

  const button = tr.querySelector(".ban-button");
  if (button) {
    button.addEventListener("click", () => {
      banExaminee(Number(item.session_id), Number(item.user_id));
    });
  }

  return tr;
};
