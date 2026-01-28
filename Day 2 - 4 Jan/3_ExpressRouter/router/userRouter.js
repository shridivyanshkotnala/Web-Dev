const express = require("express")

const userRouter = express.Router();

userRouter.get("/",(req,res,next)=>{
    res.send(`<h1>Hello Welcome to AirBNB</h1>
        <a href="./add-home">Go to home add page</a>`)
}

)
module.exports = userRouter