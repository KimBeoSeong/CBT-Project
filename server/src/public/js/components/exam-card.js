import { formatDate } from "../utils/index.js";

/**
 * 시험 카드 UI
 * @param {ExamBody} data
 * @returns {string}
 */
export const examCard = (data) => {
  const statusLabel = {
    draft: "준비 중",
    published: "접수 중",
    closed: "종료됨",
  }[data.status] || "미정";

  const statusColor = {
    draft: "#bdbdbd",
    published: "#1976d2",
    closed: "#9e9e9e",
  }[data.status] || "#ccc";

  return /* html */ `
    <div 
      style="
        border: 1px solid #e0e0e0;
        border-radius: 10px;
        padding: 16px 20px;
        margin: 10px 0;
        box-shadow: 0 1px 4px rgba(0,0,0,0.08);
        background: #fff;
        transition: transform 0.1s ease;
      "
      onmouseover="this.style.transform='scale(1.02)'"
      onmouseout="this.style.transform='scale(1)'"
    >
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h3 style="margin: 0; font-size: 18px; font-weight: 600;">
            ${data.exam_name}
          </h3>
          <div style="font-size: 14px; color: #757575;">
            ${data.exam_type}
          </div>
          <div style="font-size: 24px; color: #757575;">
            응시날짜: ${formatDate(data.exam_start_time, 'yyyy.MM.dd')}
          </div>
        </div>
        <span
          style="
            padding: 4px 10px;
            border-radius: 6px;
            font-size: 13px;
            color: white;
            background: ${statusColor};
          "
        >
          ${statusLabel}
        </span>
      </div>

      <hr style="margin: 12px 0; border: none; border-top: 1px solid #eee;" />

      <div style="display: grid; grid-template-columns: 1fr 1fr; row-gap: 4px; font-size: 14px; color: #424242;">
        <div><strong>신청 시작:</strong> ${formatDate(data.apply_start_date, 'yy.MM.dd')}</div>
        <div><strong>신청 마감:</strong> ${formatDate(data.apply_end_date, 'yy-MM-dd')}</div>
      </div>
      
          <div style="text-align: right; margin-top: 12px;">
              <button
                style="
                  background-color: blue;
                  color: white;
                  border: none;
                  border-radius: 6px;
                  padding: 8px 16px;
                  font-size: 14px;
                  cursor: pointer;
                "
                onclick="location.href='/pages/examList'"
              >
                신청하기
              </button>
          </div>
    </div>

  `;
};