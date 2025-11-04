const tableBody = document.querySelector("tbody");
const examId = window.location.pathname.split("/").pop(); // URL에서 examId 추출

async function fetchExamineeData() {
  try {
    const res = await fetch(`/admin/examinee/${examId}/data`);
    const { success, data } = await res.json();
    if (!success) return;

    console.log(data);

    renderTable(data);
  } catch (err) {
    console.error("데이터 불러오기 실패:", err);
  }
}

const renderTable = (data) => {
  tableBody.innerHTML = data
    .map(
      (item) => /* html */`
        <form>
          <tr class="${item.test_status}">
            <td>${item.candidate_id}</td>
            <td>${item.username}</td>
            <td>${item.ip_address}</td>
            <td>${translateStatus(item.test_status)}</td>
            <td>
              <div class="progress-bar">
                <div class="progress-fill" style="width: ${
                  item.progress
                }%"></div>
                <span>${item.progress}%</span>
              </div>
            </td>
            <td>${formatDate(item.logged_in_at)}</td>
            <td><button class="ban-button" name="ban-${
              item.user_id
            }">퇴출</button></td>
          </tr>
        </form>
      `
    )
    .join("");
}

const translateStatus = (status) => {
  switch (status) {
    case "active":
      return "응시 중";
    case "submitted":
      return "제출 완료";
    case "not_tested":
      return "미응시";
    default:
      return "미정";
  }
}

const formatDate = (dateString) => {
  const d = new Date(dateString);
  const pad = (n) => n.toString().padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

// 2초마다 갱신
fetchExamineeData();
setInterval(fetchExamineeData, 2000);
