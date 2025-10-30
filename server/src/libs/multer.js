import multer from 'multer'
import path from 'path'

//업로드 폴더
const updir = path.join(__dirname,'image/')
const qwer = multer({
    //저장
    storage : multer.diskStorage({
        destination : (req,file,cb)=>{
            cb(null,updir)
        },
        filename: (req,file,cb)=>{
            //한글깨짐 처리
            const oriName = Buffer.from(file.originalname,'latin1').toString('utf-8')
            const ext = path.extname(oriName)
            cb(null,path.basename(oriName,ext)+Date.now()+ext)
        }
    }),
    limits : {fileSize : 10 * 1024 * 1024}

})

export default qwer;