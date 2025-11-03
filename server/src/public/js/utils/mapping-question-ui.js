import { ArrangementUI } from "../components/arrangement.js";
import { MultipleChoiceUI } from "../components/multiple-choice.js";
import { ShortAnswerUI } from "../components/short-answer.js";

/**
 * @typedef {Pick<QuestionBank, 'question_type'>} QuestionType
 */

/** @type {Record<QuestionType, (qeustion: QuestionBank) => string>} */
const mappingQuesionUI = {
  multiple_choice: MultipleChoiceUI,
  short_answer: ShortAnswerUI,
  arrangement: ArrangementUI,
};

/**
 * 문제 유형에 따라 적절한 UI를 매핑하는 함수
 * @param {QuestionBank} question
 * @returns {string}
 */
export const renderQuestionUI = (question) => {
  return mappingQuesionUI[question.question_type](question);
};
