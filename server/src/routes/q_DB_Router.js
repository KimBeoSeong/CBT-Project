import { Router } from 'express'
import { pool } from '../libs/mysql.js';
import path from 'path';

import fs from 'fs/promises';

const router = Router();

let limit = 10   // 한 페이지에 보여줄 내용 갯수
let pageLimit = 4 //페이지 하단에 보여줄 페이지번호 갯수
//문제 목록
const listFunc = async (req,res)=>{
    
    let nowpage = eval(req.params.nowpage || 1)
    console.log('/ nowpage : ',req.params.nowpage)
    console.log('나 지나가요1')
    const start = (nowpage-1)*limit
    let limitData = [start,limit]             
    let pd = {
        nowpage : nowpage,
        start:start,
        startPage : Math.floor((nowpage-1)/pageLimit)*pageLimit+1,
        
    }
    pd.endPage = pd.startPage + pageLimit
    console.log('나 지나가요2')

    await pool.query('select * from exam_q order by id desc limit ?,?',limitData, async (err,ret)=>{
        if(err){
            console.log('나 지나가요3')

            console.log('목록 sql 실패',err.message)
        }
        else{
            console.log('나 지나가요4')

            await pool.query('select count(*) as tot from exam_q',limitData,(err2,ret2)=>{
                if(err2){
                    console.log('목록 sql 실패',err.message)
                }else{
                    pd.totalPage = Math.ceil(ret2[0].tot/limit)

                    if(pd.endPage > pd.totalPage+1){
                        pd.endPage = pd.totalPage+1
                    }

                res.render('listQuestion.html',{mainData : ret,pd:pd})
                }
            })
            //console.log('목록 sql 성공',ret)
            
        }
    })

}
//json파일로 저장
function createJson(QQ){
        async function saveJsonFile(filePath, data) {
            try {
                // 폴더가 없으면 생성
                await fs.mkdir(path.dirname(filePath), { recursive: true });

                // JSON 파일 쓰기
                await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');

                console.log('JSON 파일 생성 성공:', path.basename(filePath));
            } catch (err) {
                console.log('JSON 파일 생성 실패', err.message);
            }
        }
        const jsonFileName = `${QQ.qname}.json`;
        const jsonFilePath = path.join(__dirname, '../question', jsonFileName);
        (async()=>{
            await saveJsonFile(jsonFilePath, QQ);
        })();
        
}


//json파일 읽어오기
async function readJsonFile(fileName){
        //파일명에 확장자 추가
        fileName += '.json';
        console.log("불러올 파일명 :",fileName)
        //파일경로 생성
        const filePath = path.join(__dirname, '../question', fileName);
        console.log("불러올 파일위치 :",filePath)

        // 파일을 Buffer로 읽음 (문자열 변환 X)
        const fileBuffer = await fs.readFile(filePath);
        
        
        return JSON.parse(fileBuffer)
}


router.get('/',listFunc) 
router.get('/:nowpage',listFunc) 

//상세목록
router.get('/detailQuestion/:qname/:nowpage', async (req, res) => {
    let fileName = req.params.qname;
    const nowpage = req.params.nowpage;
    try {
        const data = await readJsonFile(fileName);
        // nunjucks에서 JSON 객체를 사용
        res.render('detailQuestion.html', { md: data, nowpage });
    } catch (err) {
        console.error(err);
        res.status(404).send('해당 파일을 찾을 수 없습니다.');
    }
});

//문제등록창 이동
router.get('/insertQuestion/:nowpage',(req,res)=>{
    console.log(req.params.nowpage)
    res.render('insertQuestion.html',{nowpage : req.params.nowpage})
})

//문제 등록
router.post('/', (req, res) => {
    const { title, subject, answer,description } = req.body;
    if (!title) return res.send('제목을 입력하세요.');

    const sql = `INSERT INTO exam_q (title, subject, answer, qname) VALUES (?, ?, ?, ?)`;

    pool.query(sql, [title, subject, answer, ''], (err, result) => {
        if (err) {
            console.log('문제등록 실패', err.message);
            return res.send('DB 오류');
        }

        // insertId 가져오기
        const insertId = result.insertId;
        const qname = subject + insertId;

        // DB에 qname 업데이트
        pool.query('UPDATE exam_q SET qname = ? WHERE id = ?', [qname, insertId],(err2)=>{
            if(err2){
                console.log('qname 업데이트 실패', err2.message);
            } 
        });

        console.log('문제등록 성공, insertId:', insertId);
        //문제 데이터
        const questionData = { id: insertId, title, subject, answer ,description,qname};

        createJson(questionData)
        
        res.redirect('/');
    });
});


//문제 일괄 삭제
router.post('/deleteChecked', (req, res) => {
    
    const ids = req.body.ids; // 선택된 id들

    if (!ids) {
        return res.send('삭제할 항목이 없습니다.');
    }

    const searchsql = `SELECT qname FROM exam_q WHERE id IN (?)`;
    pool.query(searchsql, [ids], (err, results) => {
        if (err) {
            console.log('qname 조회 실패:', err.message);
            return res.send('DB 조회 오류');
        }

        //조회된 qname으로 JSON 파일 삭제
        results.forEach(row => {
            if (row.qname) {
                const jsonPath = path.join(__dirname, '../question', `${row.qname}.json`);
                fs.unlink(jsonPath, (err) => {
                    if (err) {
                        console.log(`파일 삭제 실패 (${row.qname}.json):`, err.message);
                    } else {
                        console.log(`파일 삭제 성공: ${row.qname}.json`);
                    }
                });
            }
        });

        // DB에서 데이터 삭제
        const deletesql = `DELETE FROM exam_q WHERE id IN (?)`;
        pool.query(deletesql, [ids], (err2) => {
            if (err2) {
                console.log('DB 삭제 실패:', err2.message);
                return res.send('DB 삭제 오류');
            }
            console.log('DB 삭제 성공');
            res.redirect('/'); // 목록으로 복귀
        });
    });
});

//문제 수정
router.get('/modifyQuestionForm/:qname/:nowpage',(req,res)=>{
    pool.query('select * from exam_q where qname = ?',[req.params.qname],async  (err,ret)=>{
            let md = ret[0]
            
            console.log('수정폼 sql 성공',md)
            
            try {
                const data = await readJsonFile(md.qname);
                
                console.log('json 내용 :',data.description)

                // nunjucks에서 JSON 객체를 사용
                res.render('modifyQuestionForm.html',{md : md,data : data,nowpage:req.params.nowpage})
            } catch (err) {
                console.log('수정폼 sql 실패',err.message)
                res.status(404).send('해당 파일을 찾을 수 없습니다.');
            }
            
            
            
        }
    )  
})

router.put('/modifyReg',(req,res)=>{
    
    let {id,title,subject,answer,description,nowpage} = req.body
    //console.log("받은 페이지:",nowpage)
    //검색용 qname db에서 가져와서 json원본파일 삭제 
    let getsql = `SELECT qname FROM exam_q WHERE id = ?`;
    pool.query(getsql, [id], async (err, ret) => {
        if (err) {
            console.log('기존 qname 조회 실패', err.message);
            return res.status(500).send('DB 조회 오류');
        }

        if (ret.length === 0) {
            return res.status(404).send('해당 ID 없음');
        }

        // JSON 파일 삭제
        const oldQname = ret[0].qname;
        const jsonPath = path.join(__dirname, '../question', `${oldQname}.json`);

        try {
            await fs.unlink(jsonPath);
            console.log(`파일 삭제 성공: ${oldQname}.json`);
        } catch (err) {
            console.log(`파일 삭제 실패 (${oldQname}.json):`, err.message);
        }

        //  새로운 qname 생성 및 DB 갱신
        const qname = subject + id;
        let sql = `UPDATE exam_q SET title = ?, subject = ?, answer = ?, qname = ? WHERE id = ?`;
        let data = [title, subject, answer, qname, id];

        pool.query(sql, data, (err, result) => {
            if (err) {
                console.log('문제갱신 실패', err.message);
                return res.send('DB 오류');
            }

            console.log('문제갱신 성공, id:', id);

            // 새로운 JSON 생성
            const questionData = { id, title, subject, answer, description, qname };
            createJson(questionData);

            res.json({ chk: true, qname: qname,nowpage:nowpage});
        });
    });
});

export default router;


/*

*/