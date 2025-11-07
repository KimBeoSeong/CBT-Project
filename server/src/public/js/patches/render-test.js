import { testList } from "../components/test-list.js";

const updateTestList = async () => {
  try {
    const response = await fetch("/admin/get-test", {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) throw new Error("서버 응답 오류");

    /** @type {{ data: ExamSession[] }} */
    const { data } = await response.json();

    const section = document.querySelector("#test-section");
    section.innerHTML = testList(data);
  } catch (err) {
    console.error(err);
  }
};

// 최초 1회 즉시 호출
updateTestList();

// 2초마다 갱신
setInterval(updateTestList, 2000);
