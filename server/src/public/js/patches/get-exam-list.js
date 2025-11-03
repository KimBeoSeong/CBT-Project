import { examCard } from "../components/exam-card.js";

const examList = document.querySelector("#exam-list");

(async () => {
  const { data: result } = await fetch("/exams", { method: "GET" }).then(
    (res) => res.json()
  );

  const template = result.map((data) => examCard(data)).join("");
  examList.innerHTML = template;
})();
