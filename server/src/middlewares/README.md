# 🧩 `logMiddleware` 미들웨어 사용 문서

## 📖 개요

`logMiddleware`는 **시험 응시 중 발생하는 수험생의 행동 이벤트**를
`examinee_logs` 테이블에 기록하기 위한 Express 미들웨어입니다.

이 미들웨어는 **라우터 콜백 체이닝**으로 연결되어
특정 API 요청(`start_exam`, `submit_answer`, `focus_out` 등) 시
자동으로 로그를 남기며, 불필요한 전역 감시를 피하고 **시험 세션 중에만 작동**하도록 설계되었습니다.

---

## 🧱 테이블 구조 (`examinee_logs`)

```sql
CREATE TABLE examinee_logs (
  log_id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  exam_id BIGINT UNSIGNED NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  application_id BIGINT UNSIGNED NOT NULL,
  event_type ENUM(
    'login',
    'start_exam',
    'select_option',
    'submit_answer',
    'focus_out',
    'tab_switch',
    'connection_lost',
    'finish_exam'
  ) NOT NULL,
  event_detail JSON NULL,
  ip_address VARCHAR(45) NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (exam_id) REFERENCES exam_session(exam_id),
  FOREIGN KEY (user_id) REFERENCES examinee_user(user_id),
  FOREIGN KEY (application_id) REFERENCES examinee_applies(application_id)
);
```

---

## 🧩 타입 정의 (`@typedef ExamineeLog`)

```js
/**
 * ExamineeLog - 수험생 행동 로그 기록
 * @typedef {Object} ExamineeLog
 * @property {number} log_id - 로그 고유 번호 (PK)
 * @property {number} exam_id - 시험 고유 번호 (FK → exam_session.exam_id)
 * @property {number} user_id - 수험생 고유 번호 (FK → examinee_user.user_id)
 * @property {number} application_id - 신청 고유 번호 (FK → examinee_applies.application_id)
 * @property {'login'|'start_exam'|'select_option'|'submit_answer'|'focus_out'|'tab_switch'|'connection_lost'|'finish_exam'} event_type - 로그 이벤트 유형
 * @property {Object | null} [event_detail] - 이벤트 상세 정보 (JSON)
 * @property {string | null} [ip_address] - 수험생 IP 주소 (IPv4 또는 IPv6)
 * @property {string} [created_at] - 로그 생성 시각 (ISO8601 Timestamp)
 */
```

---

## ⚙️ 미들웨어 구현

```js
import { pool } from "../../libs/mysql.js";

/**
 * 수험생 행동 로그 기록 미들웨어 팩토리
 * @param {ExamineeLog['event_type']} eventType - 이벤트 유형
 */
export const logMiddleware = (eventType) => {
  return async (req, res, next) => {
    try {
      const { examId } = req.params;

      const userId = req.session?.user?.id;
      const applicationId = req.session?.user?.applicationId || null;
      const { event_detail } = req.body;

      const xff = req.headers["x-forwarded-for"];
      const ipAddress =
        typeof xff === "string"
          ? xff.split(",")[0].trim()
          : req.ip || req.socket.remoteAddress || null;

      if (!userId) {
        console.warn("⚠️ 로그 기록 실패: 세션 정보 없음");
        return next();
      }

      await pool.query(
        `INSERT INTO examinee_logs 
         (exam_id, user_id, application_id, event_type, event_detail, ip_address)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [examId, userId, applicationId, eventType, JSON.stringify(event_detail || {}), ipAddress]
      );

      next(); // 다음 컨트롤러로 이동
    } catch (err) {
      console.error("logMiddleware error:", err);
      next(); // 로깅 실패 시에도 요청 흐름 유지
    }
  };
};
```

---

## 🧩 라우터 사용 예시

```js
import { Router } from "express";
import { logMiddleware } from "../../middlewares/log-examinee-event.js";
import { startExamController } from "../../controllers/exam/start.js";
import { submitAnswerController } from "../../controllers/exam/submit-answer.js";

export const examRouter = Router();

// ✅ 시험 시작 시 행동 로그 기록
examRouter.post(
  "/:examId/start",
  logMiddleware("start_exam"),
  startExamController
);

// ✅ 답안 제출 시 행동 로그 기록
examRouter.post(
  "/:examId/submit",
  logMiddleware("submit_answer"),
  submitAnswerController
);

// ✅ 포커스 아웃(탭 이탈) 감지 시 로그 기록
examRouter.post(
  "/:examId/focus-out",
  logMiddleware("focus_out"),
  (req, res) => res.json({ success: true })
);
```

---

## 💡 프론트엔드 이벤트 트리거 예시

```js
// 예: 수험생이 다른 탭으로 전환했을 때
window.addEventListener("blur", () => {
  fetch(`/exam/${examId}/focus-out`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      event_detail: {
        reason: "tab-switch",
        timestamp: new Date().toISOString(),
      },
    }),
  });
});
```

---

## 🧾 예시 로그 데이터 (DB 저장 결과)

| log_id | exam_id | user_id | application_id | event_type      | event_detail                          | ip_address     | created_at          |
| ------ | ------- | ------- | -------------- | --------------- | ------------------------------------- | -------------- | ------------------- |
| 1      | 102     | 2001    | 331            | `start_exam`    | `{ "browser": "Chrome 141" }`         | `192.168.0.14` | 2025-11-01 14:02:00 |
| 2      | 102     | 2001    | 331            | `focus_out`     | `{ "reason": "tab-switch" }`          | `192.168.0.14` | 2025-11-01 14:05:22 |
| 3      | 102     | 2001    | 331            | `submit_answer` | `{ "question_id": 3, "answer": "B" }` | `192.168.0.14` | 2025-11-01 14:09:18 |

---

## ✅ 요약

| 항목         | 내용                                                                                 |
| ---------- | ---------------------------------------------------------------------------------- |
| **미들웨어명**  | `logMiddleware(eventType)`                                                      |
| **적용 범위**  | 시험 응시 중(`examRouter`)의 주요 이벤트 라우트                                                  |
| **로그 대상**  | 수험생 행동 (`start_exam`, `focus_out`, `submit_answer`, …)                             |
| **핵심 데이터** | `exam_id`, `user_id`, `application_id`, `event_type`, `event_detail`, `ip_address` |
| **장점**     | 전역 감시 불필요, 시험 중 이벤트별 추적 가능                                                         |
| **활용 예시**  | 부정행위 탐지, 실시간 감시, 사후 로그 분석                                                          |