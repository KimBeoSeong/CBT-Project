import { html } from "../utils/index.js";
import { entranceButton } from "./entrance-button.js";
import { formatDate } from "../utils/index.js";

const listTitle = [
  "시험ID",
  "시험 종류",
  "시험 이름",
  "시험 코드",
  "응시 시간",
  "입장",
];

/**
 * @param {ExamSession[]} data
 */
export const testList = (data) => {
  // subject_type -> 한글 이름 매핑
  const subjectMap = {
    subject1: "정보처리기사",
    subject2: "컴퓨터활용능력",
    subject3: "정보보안기사",
    subject4: "웹디자인개발기능사",
    subject5: "워드프로세서",
  };

  return html`
    <header>
      ${listTitle
        .map(
          (test) => /* html */ `
            <div class="test-header">${test}</div>
          `
        )
        .join("")}
    </header>
    <ul class="test-container">
      ${data
        .map(
          (list) => /* html */ `
            <li class='test-element'>
              <div>${list.exam_id}</div>
              <div>${subjectMap[list.subject_type] || "미정"}</div>
              <div>${list.exam_name}</div>
              <div>${list.exam_code}</div>
              <div>${formatDate(
                list.exam_start_time,
                "yyyy-MM-dd HH:mm"
              )} - ${formatDate(list.exam_end_time, "HH:mm")}</div>
              ${entranceButton(
                list.exam_start_time, 
                list.exam_end_time,
                `/admin/monitor/${list.exam_id}`
              )}
            </li>
          `
        )
        .join("")}
    </ul>
  `;
};
