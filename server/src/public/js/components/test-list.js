

import { html } from "../utils/index.js";
import { entranceButton } from "./entrance-button.js";
import { formatDate } from "../utils/index.js";

const listTitle = [
  "시험ID",
  "시험 종류",
  "시험 이름",
  "시험 코드",
  "응시 시작 시각",
  "응시 종료 시각",
  "입장"
];

/**
 * @param {ExamSession[]} data
 */
export const testList = (data) => {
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
              <div>${list.subject_type}</div>
              <div>${list.exam_name}</div>
              <div>${list.exam_code}</div>
              <div>${formatDate(list.exam_start_time, "yyyy-MM-dd hh:mm")}</div>
              <div>${formatDate(list.exam_end_time, "yyyy-MM-dd hh:mm")}</div>
              <a href='/admin/monitor/${list.exam_id}'>
                ${entranceButton(
                  list.exam_start_time, list.exam_end_time
                )}
              </a>
            </li>
          `
        )
        .join("")}
    </ul>
  `;
};
