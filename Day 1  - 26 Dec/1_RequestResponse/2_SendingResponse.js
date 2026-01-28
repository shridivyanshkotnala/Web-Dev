const http = require("http");

const server = http.createServer((req,res)=>{
    console.log(req);
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Jai Ho Divyansh</title></head>")
    res.write("<body>Jai Badri Vishal</body>")
    res.write("</html>");
    res.end();
})

server.listen(3001)