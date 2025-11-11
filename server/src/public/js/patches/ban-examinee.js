import { examineeStore } from "../stores/examinee-store.js"

/**
 * 수험생 퇴출 처리 요청
 * @param {number} sessionId
 * @param {number} userId
 */
export async function banExaminee(sessionId, userId) {
  console.log(sessionId, userId);
  if (!confirm("정말로 해당 수험생을 퇴출하시겠습니까?")) return;

  try {
    const res = await fetch(`/admin/examinee/${sessionId}/ban/${userId}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
    });
    const { success, message } = await res.json();

    if (success) {
      alert("퇴출이 완료되었습니다.");
    } else {
      alert(message || "퇴출 실패");
    }
  } catch (err) {
    console.error("퇴출 요청 실패:", err);
  }
}
