/**
 * 시험 등록 요청 함수
 * @param {object} examData - 시험 등록에 필요한 데이터
 * @returns {Promise<object>} 서버 응답 결과
 */
export const fetchExamRegister = async (examData) => {
  try {
    const response = await fetch("/admin/exam/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(examData),
    });

    if (!response.ok) {
      throw new Error(`서버 응답 오류: ${response.status}`);
    }

    const result = await response.json();

    if (!result.success) {
      alert(result.message || "시험 등록에 실패했습니다.");
      return { success: false };
    }

    alert(result.message || "시험이 성공적으로 등록되었습니다.");
    return { success: true, data: result };
  } catch (err) {
    console.error("❌ 시험 등록 요청 실패:", err);
    alert("서버 오류로 시험 등록에 실패했습니다.");
    return { success: false, error: err };
  }
};
