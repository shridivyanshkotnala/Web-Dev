const http = require("http");

const server = http.createServer((req,res)=>{
    console.log(req)
    if (req.url === "/divyansh"){
        res.setHeader("Content-Type", "text/html");
        res.write("<html>");
        res.write("<head><title>Jai Ho Divyansh</title></head>")
        res.write("<body>Hello Divyansh</body>")
        res.write("</html>");
        return res.end();
    }
    else if (req.url === "/shashank"){
        res.setHeader("Content-Type", "text/html");
        res.write("<html>");
        res.write("<head><title>Jai Ho Shashank</title></head>")
        res.write("<body>Hello Shashank</body>")
        res.write("</html>");
        return res.end();
    }
    else{
        res.setHeader("Content-Type", "text/html");
        res.write("<html>");
        res.write("<head><title>Jai Ho Badri Vishal</title></head>")
        res.write("<body>Nanda Devi</body>")
        res.write("</html>");
        return res.end();
    }
})

server.listen(3001)