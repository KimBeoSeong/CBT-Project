import { examineeStore } from "../stores/examinee-store.js"

/**
 * 특정 시험에 속한 모든 수험생들을 불러오는 패치 함수
 */
export const fetchExamineeData = async () => {
  try {
    const examId = document.querySelector('#exam-id').value;
    const res = await fetch(`/admin/examinee/${examId}/data`);
    const { success, data } = await res.json();
    if (success) examineeStore.set(data);
  } catch (err) {
    console.error("데이터 불러오기 실패:", err);
  }
}