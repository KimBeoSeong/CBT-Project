import { pool } from "../../libs/mysql.js";
import { readJsonFile } from "../../utils/index.js";

/**
 * 
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export async function compareAnswer(req, res) {
    const { application_id, answers } = req.body;
    //console.log(req.body.application_id)
    let parsedAnswers = []
    let OX = []
    let score = 0
    let correctAnswers = 0
    let passed, saveResult, passedMessage
    try {
        parsedAnswers = JSON.parse(answers);
        for (let i = 0; i < parsedAnswers.length; i++) {
            const item = parsedAnswers[i];

            //점수 계산
            if (item) {
                const qBank_id = Object.keys(item)[0];   // 키 (문제 ID)
                const answer = item[qBank_id][0];      // 값 (선택한 답)
                const [rows] = await pool.query(
                    "SELECT answer ,qScore FROM question_bank WHERE qBank_id = ?",
                    [qBank_id]
                );
                //console.log(rows[0].qScore)
                if (answer === rows[0].answer) {
                    score += rows[0].qScore
                    correctAnswers += 1
                    console.log('정답이에요')
                    console.log('총점 :', score)
                    console.log('맞춘 갯수 : ', correctAnswers)
                    OX.push('O')
                }
                else {
                    OX.push('X')
                }
            }
        }
        console.log('정답여부 :', OX)
        //수험번호와 총점과 합격 여부를 exam_status에 저장
        if (score > 70) {
            passed = 1
            passedMessage = "합격"
        }
        else {
            passed = 0
            passedMessage = "불합격"

        }
        const checkSql = `SELECT count(*) AS cnt FROM exam_status where application_id = ?`;
        const [rows] = await pool.query(checkSql, [application_id]);
        if (rows[0].cnt === 0) {
            saveResult = `INSERT into exam_status (application_id, score, passed) values (?, ?, ?)`
            await pool.query(saveResult, [application_id, score, passed])
        }
        let searchCandi = `SELECT candidate_id FROM examinee_applies where application_id = ? `

        const [rowCandi] = await pool.query(searchCandi, [application_id]);

        const candidate_id = rowCandi[0]?.candidate_id;

        res.render('test/result.html', {
            candidate_id,
            //application_id, 
            score,
            correctAnswers,
            passedMessage,
            OX
        });

        req.session.candidateId = undefined;
    } catch (err) {
        console.error('answers 파싱 오류:', err);
    }
}