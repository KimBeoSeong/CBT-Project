/**
 *  /src/public/js/patches/get-exam-paper.js
 *  해당 시험에 맞는 시험 정보를 불러옵니다.
 */

/**
 * @typedef {Object} QuestionResponse
 * @property {ExamSession} examSession
 * @property {boolean} success
 * @property {string} message
 */

import { triggerTimer } from "./trigger-timer.js";

/** @type {HTMLInputElement} */
const examId = document.querySelector("#exam-id");

(async () => {
  /** @type {QuestionResponse} */
  const response = await fetch(`/test/${examId.value}/questions`, {
    method: "GET",
  }).then((res) => res.json());

  const { examSession } = response;

  triggerTimer(examSession, examId.value);
})();
