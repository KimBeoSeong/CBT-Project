/**
 * Node modules
 */
import { Router } from "express";
import { fileURLToPath } from "url";
import path from "path";

/**
 * Custom modules
 */
import { getAllQuestions, searchQuestions } from "#controllers/questions/list.js";
import { insertQuestion } from "#controllers/questions/insert.js";
import { examQuestionsLoad, getExamAnswer, readJsonFile } from '../../utils/index.js';
import { deleteQuestion } from "#controllers/questions/delete.js";
import { modifyForm } from "#controllers/questions/modifyform.js";
import { modifyReg } from "#controllers/questions/modifyReg.js";


const router = Router();

// 상세 보기
router.get('/detail/:qname/:nowpage', async (req, res) => {
    const { qname, nowpage } = req.params;
    console.log('qname', qname)
    try {
        const data = await readJsonFile(qname);
        res.render('questions/detail.html', { md: data, nowpage });
    } catch {
        res.status(404).send('해당 파일을 찾을 수 없습니다.');
    }
});

// 문제 등록 폼 이동
router.get('/insert/:nowpage', (req, res) => {
    res.render('questions/insert.html', { nowpage: req.params.nowpage });
});

// 문제 등록 정보 전송
router.post('/insert', insertQuestion);

//  문제 일괄 삭제
router.post('/deleteChecked', deleteQuestion);

//  문제 수정 폼 이동
router.get('/modifyForm/:qname/:nowpage', modifyForm);

//  문제 수정
router.post('/modifyReg/:nowpage', modifyReg);

// 문제 검색
router.get('/searchQuestions', searchQuestions);

//문제 출력
router.get('/examQuestionsLoad/:id',examQuestionsLoad)



//답 전송 나중에 다른곳으로 빼기
router.post('/getExamAnswer',getExamAnswer)

// 문제 목록 보기 제일 밑에 두기
router.get('/', getAllQuestions);

// 문제 목록 보기
router.get('/:nowpage', getAllQuestions);



export default router;