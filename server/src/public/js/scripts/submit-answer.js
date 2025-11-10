// 제출 버튼
document.querySelector("#result-button").addEventListener("click", (e) => {
  e.preventDefault();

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
