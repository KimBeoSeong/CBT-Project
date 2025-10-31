/**
 *  /src/public/js/patches/get-exam-paper.js
 *  해당 시험에 맞는 시험 정보와 문제들을 불러옵니다.
 */

/**
 * @typedef {Object} QuestionResponse
 * @property {ExamSession} examSession
 * @property {ExamQuestions} examPaper
 * @property {boolean} success
 * @property {string} message
 */

import { renderQuestionUI } from "../components/multiple-choice.js";
import { triggerTimer } from "./trigger-timer.js";

(async () => {
  /** @type {QuestionResponse} */
  const response = await fetch("/test/1001/questions", { method: "GET" }).then(
    (res) => res.json()
  );

  const { examPaper, examSession } = response;

  const examPaperHTML = examPaper.map(renderQuestionUI).join("");

  document.querySelector("#exam-container").innerHTML = examPaperHTML;

  triggerTimer(examSession);
})();
