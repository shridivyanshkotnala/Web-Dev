const express = require("express")

//importing the routers
const userRouter = require("./router/userRouter")
const hostRouter = require("./router/hostRouter")

const app = express();

//this middleware will always run before anyother middleware as this not depedent on any paths
app.use((req,res,next)=>{
    console.log(req.url, req.method)
    next();
})

app.use(express.urlencoded());//This express. and then urlencoded - forces body parser use everywhere in the app.js, so no need to using bodyparser.urlencoded many times in the program.

app.use(userRouter)
app.use(hostRouter)

//Always put 404 error code handling at last after handling all other middlewares, as at last this can execute
app.use((req,res,next)=>{
 
    res.status(404).send("<h1>ERROR 404 PAGE NOT FOUND</h1>")

})

app.listen(3001)