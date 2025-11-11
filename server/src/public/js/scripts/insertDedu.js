document.addEventListener("DOMContentLoaded", function () {
        const qTypeSelect = document.getElementById("qType");
        const qAnswer = document.querySelector("input[name='qAnswer']");
        const qScore = document.querySelector("input[name='qScore']");

        // 항상 NodeList 유지
        const arraySelects = document.querySelectorAll(".arrayRow .array-select");

        function handleArraySelectChange() {
            const selectedValues = Array.from(arraySelects)
                .map(s => s.value)
                .filter(v => v !== "");

            arraySelects.forEach(s => {
                Array.from(s.options).forEach(opt => {
                    if (opt.value !== "" && selectedValues.includes(opt.value) && s.value !== opt.value) {
                        opt.style.display = "none"; // 중복된 값 안 보이게
                    } else {
                        opt.style.display = ""; // 기본 표시
                    }
                });
            });
        }

        arraySelects.forEach(select => {
            select.addEventListener("change", handleArraySelectChange);
        });

        function updateRows() {
            const qType = qTypeSelect.value;

            // 모든 Row 숨기기
            document.querySelectorAll(".subjectiveRow, .multipleRow, .arrayRow,.defaultRow").forEach(row => {
                row.style.display = "none";
            });

            if (qType === "subjective") {
                document.querySelector(".subjectiveRow").style.display = "block";
            } else if (qType === "multiple") {
                document.querySelectorAll(".multipleRow").forEach(r => r.style.display = "flex");
            } else if (qType === "array") {
                document.querySelectorAll(".arrayRow").forEach(r => r.style.display = "flex");
                handleArraySelectChange();
            }
            else{
                document.querySelector(".defaultRow").style.display = "block";

            }
        }

        qTypeSelect.addEventListener("change", updateRows);
        updateRows();

        // -----------------------
        // 단답형 공백 제거
        qAnswer.addEventListener("input", () => {
            qAnswer.value = qAnswer.value.replace(/\s+/g, "");
        });

        // 제출 시 유효성 검사
        const form = document.querySelector("form[action='/questions/insert']");

        form.addEventListener("submit", (e) => {
            //배점범위 유효성 검사 (2~10)
            if(Number(qScore.value)<2 || Number(qScore.value)>10){
                e.preventDefault();
                alert("배점은 2~10 사이의 숫자만 입력 가능합니다.");
                qScore.focus();
                return;
            }

            //단답형 정답 유효성 검사
            if (qTypeSelect.value === "subjective") {
                const validPattern = /^[\uAC00-\uD7A3a-zA-Z0-9]*$/; // 한글,영어,숫자만
                if (!validPattern.test(qAnswer.value)) {
                    e.preventDefault();
                    alert("정답은 한글, 영어, 숫자만 입력 가능합니다.");
                    qAnswer.focus();
                    return;
                }
            }
        });
    });