// 초기화 버튼
document.querySelector("#reset-button").addEventListener("click", (e) => {
  e.preventDefault();
  localStorage.removeItem("answers"); // 완전 삭제
  console.log("초기화됨:", localStorage.getItem("answers"));
  location.reload(); // 새로고침으로 테이블 초기상태 갱신
});

// 제출 버튼
document.querySelector("#result-button").addEventListener("click", (e) => {
  e.preventDefault();

  alert('시험이 종료되었습니다. 고생하셨습니다.');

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
