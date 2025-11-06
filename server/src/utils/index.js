import fs from "fs/promises";
import { fileURLToPath } from "url";
import path from "path";
import { pool } from '../libs/mysql.js';

// __dirname 수동 설정 (ESM 환경용)
const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

export const transUse = (middleware) => (socket, next) =>
  middleware(socket.request, socket.request.res || {}, next);

/** 
 * 타이머 포맷 조정 함수
 * @param {number} time 
 */
export const formatTime = (time) => String(time).padStart(2, "0");

/**
 * 에러 메시지 출력 후 리다이렉트하는 헬퍼 함수
 * @param {string} message - 사용자에게 보여줄 메시지
 * @param {string} [redirectPath] - 이동할 경로 (생략 시 history.back)
 * @returns {string} HTML 스크립트 문자열
 */
export const catchError = (message, redirectPath) => {
  const safeMessage = JSON.stringify(message);
  const safePath = redirectPath ? JSON.stringify(redirectPath) : null;

  return /* html */ `
    <script>
      alert(${safeMessage});
      ${safePath ? `location.href = ${safePath};` : "history.back();"}
    </script>
  `;
};

/**
 * 수험번호 발급 함수
 * @returns {string}
 */
export const createExamCode = () => {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(6)
    .toString("hex").slice(2).toUpperCase();
  return `${year}-${suffix}`;
};

//  JSON 파일 읽기 함수
export async function readJsonFile(fileName) {
  try {
    console.log("파일이름 : ", fileName);
    const filePath = path.join(
      __dirname,
      "../mocks/questions",
      `${fileName}.json`
    );
    //console.log("filepath", filePath);
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.log(" JSON 읽기 실패:", err.message);
    throw err;
  }
}

export async function createJson(QQ) {
  try {
    const dir = path.join(__dirname, "../mocks/questions");
    await fs.mkdir(dir, { recursive: true });
    const filePath = path.join(dir, `${QQ.qname}.json`);
    await fs.writeFile(filePath, JSON.stringify(QQ, null, 2), "utf-8");
    console.log(" JSON 파일 생성 성공:", path.basename(filePath));
  } catch (err) {
    console.log(" JSON 파일 생성 실패:", err.message);
  }
}

//  문제 출력 함수
export async function examQuestionsLoad(req, res) {
    try {
        //임시 수험번호
        const candidate_id = 1

        const qNumber = Number(req.params.testqid || 1)
        const examId = Number(req.params.examId);

        console.log("시험번호:", examId, "문제번호:", qNumber);

        // 시험 아이디로 문제 배열 가져오기
        const [rows] = await pool.query(
          'SELECT bank_ids FROM exam_questions WHERE exam_id = ?',
          [examId]
        );
        
        let bankIds = rows[0].bank_ids;
        console.log("문제고유id 배열 :", bankIds);

        const qBankId = bankIds[qNumber - 1];
        console.log("문제고유id :", qBankId);

        // 문제 이름 조회
        const [qRows] = await pool.query(
          'SELECT qname FROM question_bank WHERE qBank_id = ?',
          [qBankId]
        );

        if (qRows.length === 0) {
          return res.status(404).send('해당 문제를 찾을 수 없습니다.');
        }

        const qname = qRows[0].qname;
        //console.log("문제파일명:", qname);

        // JSON 파일 읽기
        const data = await readJsonFile(qname);

        //렌더링
        const pd = data;
        //console.log(pd)
        //const { title, qType, qScore, description } = data;
        //const pd = { title, qType, qScore, description };

        res.render('test/examQuestionView.html', { pd, examId, qNumber ,candidate_id});
    } catch (err) {
        console.log('examQuestionsLoad 오류:', err.message);
        console.log(err)
        res.status(500).send('문제를 불러오는 중 오류 발생');
    }
}

// export async function getExamAnswer(req,res) {
//   try {
//     console.log("저 지금 답받는 펑션에 와있어요",req.body)
    
//   } catch (err) {
//     console.log('getExamAnswer 오류 :',err.message)
//     res.status(500).send('답 전송중 오류발생')
    
//   }
  
// }