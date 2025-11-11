import { testList } from "../components/test-list.js";

const testContainer = document.querySelector("#test-section");
let previousHTML = "";

const updateTestList = async () => {
  try {
    const response = await fetch("/admin/get-test", {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) throw new Error("서버 응답 오류");

    if (response.status === 304) return;

    /** @type {{ data: ExamSession[] }} */
    const { data } = await response.json();

    
    const newHTML = testList(data);

    // 변경 없으면 업데이트 생략
    if (newHTML === previousHTML) return;

    testContainer.innerHTML = newHTML;
  } catch (err) {
    console.error(err);
  }
};

updateTestList();

setInterval(updateTestList, 5000);
