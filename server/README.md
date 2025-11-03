
# 🧭 CBT 프로젝트 구조 리팩터링 가이드

## 📅 업데이트 개요

**날짜:** 2025-10-31  
**작성자:** 강동우  
**버전:** `v1.1.0`  
**변경 목적:**

> 프로젝트 내 `views` 및 라우터 구조를 기능 단위로 세분화하고, 중복된 라우트를 통합하여 유지보수성을 향상시킴.

---

## ✅ 주요 변경점 요약

| 구분         | 기존                                            | 변경 후                                                                              | 비고                      |
| ---------- | --------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------- |
| 📄 View 파일 | `views/examConfigViews.html`                  | `views/admin/exam-config.html`                                                    | 관리자용 시험 설정 페이지로 이동      |
| 📄 View 파일 | `views/agreeService.html`                     | `views/test/examTerms.html`                                                       | 시험 응시 전 약관 동의 페이지로 이동   |
| 🌐 요청 경로   | `POST /examRegister`                          | `POST /admin/exam/register`                                                       | 관리자 전용 시험 등록 경로로 변경     |
| 🌐 요청 경로   | `GET /pages/agreePage`                        | `GET /pages/examTerms`                                                            | 응시자 약관 페이지 경로 변경        |
| 📂 라우터 구조  | `/routes/post`, `/controllers/post` 등 모호한 폴더명 | `/routes/exams`, `/controllers/exams` 로 통합                                        | `exams` 폴더 중심으로 CRUD 관리 |
| 📁 View 폴더 | 기능별 분리되지 않음                                   | `views/admin`, `views/auth`, `views/exams`, `views/questions`, `views/test` 로 세분화 | 기능별 뷰 그룹핑 완료            |

---

## 🗂️ 변경 후 디렉터리 구조

```bash
src/
├─ views/
│  ├─ admin/
│  │  ├─ admin-dashboard.html
│  │  └─ exam-config.html           # ← 시험 설정 페이지 (기존 examConfigViews.html)
│  ├─ exams/
│  │  ├─ examList.html
│  │  ├─ examApply.html
│  │  ├─ examCheck.html
│  ├─ questions/
│  │  ├─ list.html
│  │  ├─ insert.html
│  │  ├─ detail.html
│  │  └─ modifyForm.html
│  ├─ main/
│  │  ├─ index.html
│  │  └─ my-page.html
│  └─ test/
│     └─ examTerms.html             # ← 약관 동의 페이지 (기존 agreeService.html)
│
├─ routes/
│  ├─ admin/
│  │  ├─ index.js
│  ├─ exams/
│  │  ├─ index.js
│  ├─ pages/
│  │  └─ index.js                   # ← SSR 전용 페이지 라우터
│  ├─ api/
│  │  └─ index.js
│  └─ index.js                      # ← 모든 라우터 통합
│
├─ controllers/
│  ├─ admin/
│  │  └─ register-exam.js
│  └─ exams/
│     └─ exam-apply-controller.js
│     └─ exam-check-controller.js
│     └─ exam-list-controller.js
```

---

## 🔁 라우트 변경 내역 상세

| 구분             | 기존 경로                | 변경 후 경로                     | 응답                                                    |
| -------------- | -------------------- | --------------------------- | ----------------------------------------------------- |
| **시험 설정 페이지**  | `/pages/examConfig`  | `/pages/admin/exam-config`  | HTML View                                             |
| **약관 동의 페이지**  | `/pages/agreePage`   | `/pages/examTerms`          | HTML View                                             |
| **시험 등록 요청**   | `POST /examRegister` | `POST /admin/exam/register` | JSON 응답                                               |
| **시험 관련 CRUD** | `/post/*`            | `/exams/*`                  | 컨트롤러/라우트 통합 관리 (`controllers/exams/`, `routes/exams`) |
