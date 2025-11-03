//프론트 까지 꾸웃~ 만드사람 칭찬해!!
import { examCard } from "../components/exam-card.js";


const examList = document.querySelector("#exam-list");

(async () => {
  const resp = await fetch("/exams", { method: "GET" }).then((res) =>
    res.json()
  );

  const result = resp?.data ?? [];

  if (!result.length) {
    examList.innerHTML = `<div style="padding:20px;color:#666">예정된 시험이 없습니다.</div>`;
    return;
  }

  const template = result.map((data) => examCard(data)).join("");
  examList.innerHTML = template;
})();
