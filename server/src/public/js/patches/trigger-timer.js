import { socket } from "./socket.js";

/**
 * @param {ExamSession} examSession
 * @param {string} examId
 */
export const triggerTimer = (examSession, examId) => {
  const timerDisplay = document.getElementById("timer");

  socket.off("exam-timer");
  socket.off("exam-finished");

  socket.emit("join-exam", {
    exam_start_time: examSession.exam_start_time,
    exam_end_time: examSession.exam_end_time,
  });

  // 시험 대기 중 남은 시간 표시
  socket.on("exam-timer", ({ formatted, status }) => {
    timerDisplay.textContent = `남은 시간: ${formatted}`;
  });

  // 시험 종료
  socket.on("exam-finished", ({ message }) => {
    timerDisplay.textContent = message;
    alert(message);

    //자동 제출
    const answers = localStorage.getItem("answers");
    const application_id = document.querySelector(
      'input[name="application_id"]'
    ).value;
    /// form을 동적으로 만들어서 POST 전송
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "/test/result"; // result.html로 이동

    const idInput = document.createElement("input");
    idInput.type = "hidden";
    idInput.name = "application_id";
    idInput.value = application_id;

    const answersInput = document.createElement("input");
    answersInput.type = "hidden";
    answersInput.name = "answers";
    answersInput.value = answers;

    form.appendChild(idInput);
    form.appendChild(answersInput);
    document.body.appendChild(form);

    form.submit();
  });

  window.addEventListener("beforeunload", () => {
    socket.disconnect();
  });
};
