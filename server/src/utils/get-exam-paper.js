import { mockExamQuestions } from '../mocks/exam-questions.js';
import { mockQuestionBank } from '../mocks/question-bank.js';

export const getExamPaper = (examId) => {
  const exam = mockExamQuestions.find((e) => e.exam_id === examId)
  if (!exam) return [];

  return exam.bank_ids.map((id) => 
    mockQuestionBank.find((q) => q.bank_id === id)
  );
};