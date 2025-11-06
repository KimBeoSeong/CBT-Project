/**
 * Node modules
 */
import { Router } from "express";

/**
 * Custom modules
 */
import { getAllQuestions, searchQuestions } from "#controllers/questions/list.js";
import { insertQuestion } from "../../controllers/questions/insert.js";
import { readJsonFile } from '../../utils/index.js';
import { deleteQuestion } from "../../controllers/questions/delete.js";
import { modifyForm } from "../../controllers/questions/modifyform.js";
import { modifyReg } from "../../controllers/questions/modifyReg.js";
import { adminSessionMiddleware } from "../../middlewares/admin-session-middleware.js";


const router = Router();

// 상세 보기
router.get('/detail/:qname/:nowpage',adminSessionMiddleware, async (req, res) => {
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
router.get('/insert/:nowpage',adminSessionMiddleware, (req, res) => {
    res.render('questions/insert.html', { nowpage: req.params.nowpage });
});

// 문제 등록 정보 전송
router.post('/insert',adminSessionMiddleware, insertQuestion);

//  문제 일괄 삭제
router.post('/deleteChecked',adminSessionMiddleware, deleteQuestion);

//  문제 수정 폼 이동
router.get('/modifyForm/:qname/:nowpage',adminSessionMiddleware, modifyForm);

//  문제 수정
router.post('/modifyReg/:nowpage', adminSessionMiddleware,modifyReg);

// 문제 검색
router.get('/searchQuestions', adminSessionMiddleware, searchQuestions);


// 문제 목록 보기 제일 밑에 두기
router.get('/', adminSessionMiddleware, getAllQuestions);

// 문제 목록 보기
router.get('/:nowpage', adminSessionMiddleware, getAllQuestions);



export default router;