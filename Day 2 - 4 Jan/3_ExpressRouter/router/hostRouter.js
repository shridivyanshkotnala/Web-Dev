const express = require("express")

const hostRouter = express.Router(); // dummy like app as hostRouter as there can't be more than one app.js

hostRouter.get("/add-home",(req,res,next)=>{
    
    res.send(
        `<h1>Please enter the Home details</h1>
        <form action = "/add-home" method = "POST">
        <input type ="text" name = "name" placeholder="Home Name">
        <input type= "submit">
        </form>`
    )
})


hostRouter.post("/add-home",(req,res,next)=>{
    console.log(req.body)
    res.send("<h1>Thankyou for adding...</h1>")
})

module.exports = hostRouter;
