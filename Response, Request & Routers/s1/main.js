const express=require('express')
const app=express();
const blog=require('./routes/blog')
const port=3000;

// app.use(express.static("public"))
app.use('/blog',blog)
app.get('/',(req, res)=>{
    console.log("get  Request")
    res.send('Its a get request')
}).post('/',(req, res)=>{
    console.log("post Request")
    res.send('Hello World post')
}).put('/',(req, res)=>{
    console.log("put Request")
    res.send('Hello World put')
})



app.get("/index",(req, res)=>{
   
    console.log("get  Request")
    res.sendFile('templates/index.html',{root: __dirname})
})

app.get("/api",(req, res)=>{
    res.json({a:1,b:2})
})

app.listen(port,()=>{
    console.log(`Example app listening on port ${port}`);
    
})