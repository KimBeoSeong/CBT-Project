import { pool } from "../../libs/mysql.js";
import { createJson } from "../../utils/index.js";

/**
 * 문제 등록을 처리하는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const insertQuestion = async (req, res) => {
    console.log(req.body)
    const { title, subject,qType ,qAnswer,qScore, description,solution } = req.body;
    let answer = qAnswer;

    
    let requiredFields = { 
        제목: title, 
        과목: subject, 
        문제유형: qType, 
        정답: qAnswer, 
        배점: qScore, 
        문제설명: description, 
        해설: solution
    };
    let option1, option2, option3, option4;
    let questionData;
    if (qType === "multiple") {
            const {multipleAnswer, m_option1, m_option2, m_option3, m_option4 } = req.body;
            option1 = m_option1;
            option2 = m_option2;
            option3 = m_option3;
            option4 = m_option4;
            answer = multipleAnswer
            Object.assign(requiredFields, {
                보기1: m_option1,
                보기2: m_option2,
                보기3: m_option3,
                보기4: m_option4,
                정답: answer
            });
            
        }
        else if (qType === "array") {
            const { arrayAnswer1, arrayAnswer2, arrayAnswer3,arrayAnswer4 } = req.body;
            
            const { a_option1, a_option2, a_option3, a_option4 } = req.body;
            option1 = a_option1;
            option2 = a_option2;
            option3 = a_option3;
            option4 = a_option4;
            answer = arrayAnswer1 + arrayAnswer2 + arrayAnswer3 + arrayAnswer4;
            Object.assign(requiredFields, {
                보기1: a_option1,
                보기2: a_option2,
                보기3: a_option3,
                보기4: a_option4,
                정답 : answer
            });
            
        }
        else {
            console.log("단답형이라 여기 지나감")
        }

    const missing = Object.entries(requiredFields)
        .filter(([_, value]) => !value || value.trim() === '')
        .map(([key]) => key);

    if (missing.length > 0) {
        // 클라이언트로 경고창 스크립트를 바로 응답
        return res.send(`
            <script>
                alert("다음 항목이 입력되지 않았습니다: ${missing.join(', ')}");
                history.back();
            </script>
        `);
    }
    


    try {
        const [result] = await pool.query(
            `INSERT INTO question_bank (title, subject, qType, answer, qScore, qname) VALUES (?, ?, ?, ?, ?, '')`,
            [title, subject,qType, answer, qScore]
        );

    const insertId = result.insertId;
    const qname = subject + insertId;

    await pool.query(`UPDATE question_bank SET qname = ? WHERE qBank_id = ?`, [
      qname,
      insertId,
    ]);
    //문제 유형에 따라 json파일에 들어갈 내용 구분
    if(qType === "multiple"){
        questionData = { qBank_id:insertId, title, subject, qType, answer, description, qScore, qname, option1, option2, option3, option4,solution};
    }
    else if(qType === "array"){
        questionData = { qBank_id:insertId, title, subject, qType, answer, description, qScore, qname, option1, option2, option3, option4,solution };
    }
    else{
        questionData = { qBank_id:insertId, title, subject, qType, answer, description, qScore, qname ,solution};
    }
        

        

        

        await createJson(questionData);

        console.log(' 문제등록 성공:', insertId);
        res.redirect('/questions?created=1');
    } catch (err) {
        console.log(' 문제등록 실패:', err.message);
        res.status(500).send('DB 오류');
    }
}
/**
 * 문제 유형은 multiple(객관식),subjective(단답형),array(배열형)
 */