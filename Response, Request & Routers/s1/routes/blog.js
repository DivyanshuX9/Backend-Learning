const express = require('express')
const router = express.Router()
const app=express();

// router.use((req,res,next)=>{
//     console.log("Time :",Date.now())
// })

router.get('/',(req,res)=>{
    res.send("Time :",Date.now())
})

router.get('/about',(req,res)=>{
    res.send("About Birds")
})

router.get('/blogpost/:slug ',(req,res)=>{
    res.send("About Birds")
})


module.exports=router