document.addEventListener("DOMContentLoaded", function () {
            // 배열형 select 노드 가져오기
            const arraySelects = document.querySelectorAll('.container select');

            function handleArraySelectChange() {
                const selectedValues = Array.from(arraySelects)
                    .map(s => s.value)
                    .filter(v => v !== "");

                arraySelects.forEach(s => {
                    Array.from(s.options).forEach(opt => {
                        if (opt.value !== "" && selectedValues.includes(opt.value) && s.value !== opt.value) {
                            opt.style.display = "none"; // 이미 선택된 값은 안보이게
                        } else {
                            opt.style.display = ""; // 그 외는 보이게
                        }
                    });
                });
            }

            // change 이벤트 등록
            arraySelects.forEach(select => {
                select.addEventListener("change", handleArraySelectChange);
            });

            // 페이지 로드 시 초기 적용
            handleArraySelectChange();

            const form = document.getElementById("frm");
            const qAnswerInput = document.querySelector(".subjectiveRow input[name='qAnswer']");
            const qScore = document.querySelector("input[name='qScore']");

            // 입력 중 공백 제거
            qAnswerInput.addEventListener("input", function() {
                this.value = this.value.replace(/\s/g, ""); // 공백 제거
            });

            // 제출 시 검사
            form.addEventListener("submit", function(e) {

                
                if (qAnswerInput && qAnswerInput.offsetParent !== null) { // subjectRow 보이는 경우만 검사
                    const val = qAnswerInput.value;
                    const valid = /^[가-힣a-zA-Z0-9]*$/.test(val); // 한글,영어,숫자만 허용
                    if (!valid) {
                        e.preventDefault();
                        alert("정답에는 한글, 영어, 숫자만 입력 가능합니다.");
                        qAnswerInput.focus();
                    }
                }
            });
        });