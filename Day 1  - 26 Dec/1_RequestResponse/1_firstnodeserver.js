const http = require("http");

const server = http.createServer((req,res)=>{console.log(req);});

server.listen(3001,()=>{console.log("The server is running...");});