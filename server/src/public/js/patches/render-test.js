import { testList } from "../components/test-list.js";

(async () => {
  try {
    const response = await fetch("/admin/get-test", {
      method: "GET",
      credentials: "include",
    });

    /** @type {{ data: ExamSession[] }} */
    const { data } = await response.json();

    document.querySelector("#test-section").innerHTML = testList(data);
  } catch (err) {
    console.error(err);
    alert("서버 에러 발생");
  }
})();
