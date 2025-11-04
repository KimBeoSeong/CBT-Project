import { updateExamResult } from "../components/update-exam-result.js";

const submitForm = async () => {
  try {
    const allAnswers = localStorage.getItem('answers');

    const response = await fetch('/test/post-answer', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: allAnswers,
    });

    const result = await response.json();

    updateExamResult(result);
  } catch (err) {
    console.error(err);
  }
}