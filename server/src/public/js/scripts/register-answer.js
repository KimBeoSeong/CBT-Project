// 제출 이벤트
document.querySelector("#submit-form").addEventListener("submit", (e) => {
  e.preventDefault();
  
  

  const formData = Object.fromEntries(new FormData(e.target));
  const qNumber = formData.qNumber - 1;
  let answer
  const qBank_id = formData.qBank_id;
  //배열형일떄 답 합치기
  if(formData.qType === "array"){
    //console.log("전 배열형이에요")
    answer = formData.examAnswer+formData.examAnswer2+formData.examAnswer3+formData.examAnswer4
  }
  else{
  answer = formData.examAnswer;
  }

  if (formData.qType === "subjective") {
      const validPattern = /^[\uAC00-\uD7A3a-zA-Z0-9]*$/; // 한글,영어,숫자만
      if (!validPattern.test(answer)) {
          e.preventDefault();
          alert("정답은 한글, 영어, 숫자만 입력 가능합니다.");
          
      }
      else{
        // localStorage에서 기존 답 가져오기
        const allAnswers = JSON.parse(localStorage.getItem("answers") || "[]");

        // 해당 문제 번호의 답 덮어쓰기
        allAnswers[qNumber] = { [qBank_id]: [answer] };

        // 다시 저장
        localStorage.setItem("answers", JSON.stringify(allAnswers));

        // 화면 갱신
        const el = document.querySelector(`#qq_${qNumber + 1}`);
        if (el) el.innerHTML = answer;
      }
  }
  
    

  // localStorage에서 기존 답 가져오기
  const allAnswers = JSON.parse(localStorage.getItem("answers") || "[]");

  // 해당 문제 번호의 답 덮어쓰기
  allAnswers[qNumber] = { [qBank_id]: [answer] };
  
  
  

  // 다시 저장
  localStorage.setItem("answers", JSON.stringify(allAnswers));

  // 화면 갱신
  const el = document.querySelector(`#qq_${qNumber + 1}`);
  if (el) el.innerHTML = answer;

  console.log("현재 저장 상태:", localStorage.getItem("answers"));
  
});
