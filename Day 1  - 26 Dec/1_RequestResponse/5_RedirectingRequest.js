const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

  // 1️⃣ HANDLE POST FIRST
  if (req.url.toLowerCase() === "/submit-details" && req.method === "POST") {
    
      fs.writeFileSync("user.txt", "DIVYANSH JI"); //creating and writing a file in response

      res.statusCode = 302; //Redirecting code
      res.setHeader("Location", "/");
      return res.end();
  }

  // 2️⃣ DEFAULT PAGE
  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head><title>Complete Coding</title></head>");
  res.write("<body>");
  res.write("<h1>Enter Your Details</h1>");
  res.write('<form action="/submit-details" method="POST">');
  res.write('<input type="text" name="username"><br>');
  res.write('<input type="radio" name="gender" value="male">Male');
  res.write('<input type="radio" name="gender" value="female">Female<br>');
  res.write('<input type="submit">');
  res.write("</form>");
  res.write("</body>");
  res.write("</html>");
  res.end();
});

server.listen(3001);
