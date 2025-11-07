/**
 * @typedef {(req: import('express').Request, res: import('express').Response) => any} RouterHandler
 */

/**
 * Admin - 관리자 인증 정보
 * @typedef {Object} Admin
 * @property {number} user_id - 관리자 고유 번호
 * @property {string} id - 관리자 로그인 아이디
 * @property {string} password_hash - 패스워드
 * @property {'admin'} role - 사용자 역할
 * @property {string} [created_at] - 계정 생성 시각 (ISO8601)
 * @property {string} [updated_at] - 계정 수정 시각 (ISO8601)
 */

/**
 * ExamineeUser - 회원 인증 정보
 * @typedef {Object} ExamineeUser
 * @property {number} user_id - 회원 고유 번호
 * @property {string} id - 회원 로그인 아이디
 * @property {string} password_hash - 패스워드
 * @property {string} username - 회원 이름
 * @property {string} email - 회원 이메일
 * @property {'member'} role - 사용자 역할
 * @property {'active' | 'banned'} status 응시 가능 여부
 * @property {string} created_at - 회원 계정 생성 일자
 * @property {string} updated_at - 회원 계정 수정 일자
 */

/**
 * ExamineeApplies - 시험 신청 목록
 * @typedef {Object} ExamineeApplies
 * @property {number} application_id - 시험 신청 고유 번호
 * @property {number} user_id - 회원 고유 번호
 * @property {number} exam_id - 시험 고유 번호
 * @property {string} candidate_id - 수험 번호
 * @property {boolean} verified - 신청한 시험 응시 승인 여부
 * @property {'not_tested' | 'in_progress' | 'finished' | 'banned'} test_status - 응시 여부
 * @property {string} applied_at - 시험 신청한 날짜
 */

/**
 * ExamSession - 각 시험 정보
 * @typedef {Object} ExamSession
 * @property {number} exam_id - 시험 고유 번호
 * @property {string} subject_type - 시험 종류
 * @property {string} exam_name - 시험 이름
 * @property {string} exam_code - 시험 식별 코드
 * @property {string} apply_start_date - 접수 시작 날짜
 * @property {string} apply_end_date - 접수 마감 날짜
 * @property {string} exam_start_time - 응시 시작 시간
 * @property {string} exam_end_time - 응시 종료 시간
 * @property {'draft' | 'published' | 'closed'} status - 시험 처리 상태
 */

/**
 * ExamQuesions - 시험지 정보
 * @typedef {Object} ExamQuestions
 * @property {number} question_id - 시험 문제 고유 번호
 * @property {number} exam_id - 시험 고유 번호
 * @property {number[]} bank_ids - 문제은행 ID 배열 (JSON)
 */

/**
 * QuestionBank - 문제 은행 테이블
 * @typedef {Object} QuestionBank
 * @property {number} bank_id - 문제 고유 아이디 (PK)
 * @property {string} subject_type - 자격증/과목 종류
 * @property {'multiple_choice' | 'short_answer' | 'arrangement'} question_type - 문제 유형
 * @property {string} question_text - 문제 질문 (본문)
 * @property {Object[] | null} [options] - 객관식 문제 선택지 배열 (예: ["A", "B", "C", "D"])
 * @property {string[] | number[] | null} [correct_answer] - 정답 배열 (예: ["B"], [2, 3])
 * @property {number} [score=5] - 배점 (기본값 5)
 * @property {string | null} [explanation] - 정답 설명 또는 해설
 */

/**
 * ExamineeExamSession - 수험생의 시험 응시 정보
 * @typedef {Object} ExamineeExamSession
 * @property {number} session_id - 시험 세션 고유 아이디
 * @property {number} exam_id - 시험 고유 번호 (FK → exam_session.exam_id)
 * @property {number} user_id - 회원 고유 번호 (FK → examinee_user.user_id)
 * @property {number} application_id - 시험 신청 고유 번호 (FK → examinee_applies.application_id)
 * @property {number} [score=0] - 점수
 * @property {number} [correctly_answered=0] - 맞춘 문제 개수
 * @property {number} [progress=0] - 시험 진행률 (0~100)
 * @property {boolean} [passed=false] - 합격 여부
 * @property {string | null} [logged_in_at] - 로그인한 시각 (ISO8601 Timestamp)
 * @property {string | null} [finished_at] - 시험 종료 시각 (ISO8601 Timestamp)
 * @property {'not_tested' | 'active' | 'submitted' | 'banned'} test_status - 시험 상태
 */

/**
 * ExamineeLog - 수험생 행동 로그 기록
 * @typedef {Object} ExamineeLog
 * @property {number} log_id - 로그 고유 번호 (PK)
 * @property {number} exam_id - 시험 고유 번호 (FK → exam_session.exam_id)
 * @property {number} user_id - 수험생 고유 번호 (FK → examinee_user.user_id)
 * @property {number} application_id - 신청 고유 번호 (FK → examinee_applies.application_id)
 * @property {'login' | 'start_exam' | 'select_option' | 'submit_answer' | 'focus_out' | 'tab_switch' | 'connection_lost' | 'finish_exam'} event_type - 로그 이벤트 유형
 * @property {Object | null} [event_detail] - 이벤트 상세 정보 (JSON)
 * @property {string | null} [ip_address] - 수험생 IP 주소 (IPv4 또는 IPv6)
 * @property {string} [created_at] - 로그 생성 시각 (ISO8601 Timestamp)
 */
