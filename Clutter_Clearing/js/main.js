const express = require('express')
const fileUpload = require('express-fileupload');
const router = express.Router()
const app=express();


router.use(fileUpload({
    limits:{fileSize:100*1024*1024}
}))

router.post('/',async function(req,res,next){
    if (!req.files || !req.files.file) {
        return res.status(422).send("No files were uploaded");
    }
    const upload=req.files.file;

    if(upload.mimtype==='application/zip'){
        const path=--dirname+'/zip/'+upload.name;
        await upload.mv(path)
    }else if(upload.mimtype==='application/png'){
        const path=--dirname+'/png/'+upload.name;
        await upload.mv(path)
    }
    else if(upload.mimtype==='application/jpg'){
        const path=--dirname+'/jpg/'+upload.name;
        await upload.mv(path)
    }
    else if(upload.mimtype==='application/pdf'){
        const path=--dirname+'/pdf/'+upload.name;
        await upload.mv(path)
    }
})

module.exports=router;