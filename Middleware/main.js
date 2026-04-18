const express = require('express')
const app = express()
const port = 3000
const fs=require("fs")

const blog=require('./routes/blog')

app.use('/blog',blog)

app.use(express.static("public"))

app.use((req,res,next)=>{
    console.log(req.headers);
    
    // fs.writeFileSync("logs.txt",`${Date.now()} is a ${req.method}\n`)
    fs.appendFileSync("logs.txt",`${Date.now()} is a ${req.method}\n`)
    req.divv=56;
    console.log(`${Date.now()} is a ${req.method}`);
    next()  // if we remove next the request will be hanging and if we use res.send() then the error will not come and we dont have to write next()
})

app.use((req,res,next)=>{
    console.log('m2');
    next()  // if we remove next the request will be hanging
})

 


app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.get('/about', (req, res) => {
    res.send('Hello About!'+ req.divv)
  })

  
app.get('/contact', (req, res) => {
    res.send('Hello Contact!')
  })


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
