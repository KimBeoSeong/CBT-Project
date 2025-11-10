document.addEventListener("DOMContentLoaded", () => {
      const selects = document.querySelectorAll(".answer-select");

      function updateSelectOptions() {
        // "-" 제외, 선택된 값만 수집
        const selectedValues = Array.from(selects)
          .map(select => select.value)
          .filter(value => value !== "-");

        selects.forEach(select => {
          [...select.options].forEach(option => {
            if (option.value === "-") {
              option.style.display = ""; // 항상 보이게
            } else {
              // 중복 선택 방지
              if (selectedValues.includes(option.value) && select.value !== option.value) {
                option.style.display = "none";
              } else {
                option.style.display = ""; // 선택 가능
              }
            }
          });
        });
      }

      selects.forEach(select => {
        select.addEventListener("change", updateSelectOptions);
      });
    });