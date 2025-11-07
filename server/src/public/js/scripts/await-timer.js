import { socket } from "../patches/socket.js";
const examId = document.querySelector("#exam-id");

(async () => {
  /** @type {QuestionResponse} */
  const response = await fetch(`/test/${examId.value}/questions`, {
    method: "GET",
  }).then((res) => res.json());

  const { examSession } = response;

  socket.emit('join-exam', {
    exam_start_time: examSession.exam_start_time,
    exam_end_time: examSession.exam_end_time,
  });

  socket.on("exam-timer", ({ status }) => {
    if (status !== "waiting") {
      location.href = `/test/examQuestionsLoad/${examId.value}/1`;
    }
  });
})();
