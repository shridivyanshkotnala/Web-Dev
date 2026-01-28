const bodyParser = require("body-parser");
const express = require("express")

const app = express();

app.get("/",(req,res,next)=>{
    console.log("Handling the get request for path /",req.url, req.method)
    res.send("<h1>Welcome to Shri Divyansh Ji Ka server</h1>")
    
}) //here no need of next() as app.get both are for different types of paths, so automatically middlewares are treated differently. 

app.get("/contact-us",(req,res,next)=>{
    console.log("Handling the get request for path /contact-us",req.url, req.method)
    res.send(
        `<h1>Please enter the details below</h1>
        <form action = "/contact-us" method = "POST">
        <input type ="text" name = "name" placeholder="Enter your Name">
        <input type ="email" name = "email">
        <input type= "submit">
        </form>`
    )

})

//Testing middleware for Post request - to show that req.body has no effect until the app.use bodyparser is called out... as after this post we will again use post for the same route /contact us hence we will use next() to move to next middleware and avoid res.send here to allow to move next() to the next post middleware

app.post("/contact-us",(req,res,next)=>{
    console.log("TestMiddleware the POST request for path /contact-us",req.url, req.method, req.body)
    next()
})

app.use(bodyParser.urlencoded())

app.post("/contact-us",(req,res,next)=>{
    console.log("Handling the POST request for path /contact-us",req.url, req.method,req.body)
    res.send("<h1>We will shortly contact you...</h1>")
})

app.listen(3001);