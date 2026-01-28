const express = require('express')

const app = express()

//Formation of middleware 
app.use((req,res,next)=>{
    console.log("First Middleware",req.url, req.method)
    next();
})

app.use((req,res,next)=>{
    console.log("Second Middleware",req.url, req.method)
    res.send("<p>Jai Shree Ram, chal gaya Express Server</p>")
})


app.listen(3001);