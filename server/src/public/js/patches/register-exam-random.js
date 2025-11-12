import { initQidScoring } from "./update-sum-score.js";

//  랜덤하게 문제들을 입력 칸에 채우기
document.addEventListener("DOMContentLoaded",()=>{
    const randomBtn = document.querySelector("#random-btn");
    const inputs = document.querySelectorAll(".id-input")

    randomBtn.addEventListener("click",(e)=>{
        e.preventDefault()

        // 모든 question-card 요소
        const cards = document.querySelectorAll("#questionBank .question-card");

        // 모든 bankId 가져오기 (dataset.bankId는 문자열이므로 Number로 변환)
        let bankIds = Array.from(cards).map(card => Number(card.dataset.bankId));

        console.log("전체 bankIds:", bankIds);

        //  랜덤 셔플(Fisher-Yates Shuffle)
        for (let i = bankIds.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [bankIds[i], bankIds[j]] = [bankIds[j], bankIds[i]];
        }

        // ✅ 앞에서 20개만 사용
        const selected = bankIds.slice(0, 20);

        console.log("랜덤 20개 bankIds:", selected);

        // inputs 칸에 넣기
        inputs.forEach((input, index) => {
            if (selected[index] !== undefined) {
                input.value = selected[index];
            }
        });

      //랜덤으로 등록시 점수 계산
        initQidScoring();

    })
})
