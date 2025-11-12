// 제출 버튼
document.querySelector("#result-button").addEventListener("click", (e) => {
  e.preventDefault();

  if (!confirm('시험을 제출하시겠습니까?')) return;

  const answers = localStorage.getItem("answers");
  const application_id = document.querySelector(
    'input[name="application_id"]'
  ).value;
  //console.log(application_id)
  alert('시험이 종료되었습니다. 고생하셨습니다.');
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

  localStorage.removeItem('answers');

  form.submit();
});
