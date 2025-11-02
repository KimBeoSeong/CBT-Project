export const questionLists = [
  {
    bank_id: 1,
    subject_type: "정보처리기사",
    question_type: "multiple_choice",
    question_text: "다음 중 JavaScript에서 변수를 선언하는 키워드가 아닌 것은?",
    options: ["var", "let", "const", "make"],
    correct_answer: ["make"],
    score: 5,
    explanation: "JavaScript에서는 var, let, const 키워드로 변수를 선언하며 'make'는 존재하지 않습니다."
  },
  {
    bank_id: 2,
    subject_type: "정보처리기사",
    question_type: "multiple_choice",
    question_text: "HTTP 상태 코드 404는 무엇을 의미하는가?",
    options: ["요청 성공", "서버 오류", "페이지를 찾을 수 없음", "인증 실패"],
    correct_answer: ["페이지를 찾을 수 없음"],
    score: 5,
    explanation: "404는 클라이언트 요청에 해당 리소스가 없음을 의미합니다."
  },
  {
    bank_id: 3,
    subject_type: "컴퓨터활용능력 1급",
    question_type: "short_answer",
    question_text: "엑셀에서 셀 병합을 해제하는 단축키는 무엇인가?",
    correct_answer: ["Alt", "H", "M", "C"],
    score: 5,
    explanation: "Alt → H → M → C 순서로 눌러 병합 해제를 실행할 수 있습니다."
  },
  {
    bank_id: 4,
    subject_type: "정보보안기사",
    question_type: "multiple_choice",
    question_text: "다음 중 대칭키 암호화 알고리즘이 아닌 것은?",
    options: ["AES", "DES", "RSA", "Blowfish"],
    correct_answer: ["RSA"],
    score: 5,
    explanation: "RSA는 비대칭키(공개키) 암호화 방식입니다."
  },
  {
    bank_id: 5,
    subject_type: "웹 개발",
    question_type: "arrangement",
    question_text: "다음 HTML 태그를 올바른 구조 순서대로 배열하시오.",
    options: ["<head>", "<html>", "<body>", "<title>"],
    correct_answer: ["<html>", "<head>", "<title>", "<body>"],
    score: 10,
    explanation: "HTML 문서는 html → head → title → body 순으로 구조화됩니다."
  }
];
