import { testList } from "../components/test-list.js";

const testContainer = document.querySelector("#test-section")

const updateTestList = async () => {
  try {
    const response = await fetch("/admin/get-test", {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) throw new Error("서버 응답 오류");

    /** @type {{ data: ExamSession[] }} */
    const { data } = await response.json();

    testContainer.innerHTML = testList(data);
  } catch (err) {
    console.error(err);
  }
};

updateTestList();

setInterval(updateTestList, 2000);
