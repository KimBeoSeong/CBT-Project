import { initQidScoring } from "../patches/update-sum-score.js";


//  랜덤하게 문제들을 입력 칸에 채우기
document.addEventListener("DOMContentLoaded",()=>{
    const randomBtn = document.querySelector("#random-btn");
    const inputs = document.querySelectorAll(".id-input")

    randomBtn.addEventListener("click",(e)=>{
        e.preventDefault()

        const firstCard = document.querySelector("#questionBank .question-card");
        // 첫 번째 문제의 id
        const bankId = firstCard.dataset.bankId;

        console.log('bankId:', bankId); // 👉 "31"


        // 문제 개수
        const quescount = document.querySelector("#questionBank").childElementCount
        console.log("문제개수:", quescount)
        const numbers = Array.from({length:quescount}, (_,i) => i+1)
        console.log(numbers.length)

        //랜덤하게 섞기
        for (let i = numbers.length - 1 ; i > 0 ; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }

        //칸에 랜덤 번호 넣기
        inputs.forEach((input,index)=>{
        input.value = numbers[index] + Number(bankId) - 1
        })    
        console.log("랜덤문제 번호:",numbers)



        
      //랜덤으로 등록시 점수 계산
        initQidScoring();

        

    })
})
