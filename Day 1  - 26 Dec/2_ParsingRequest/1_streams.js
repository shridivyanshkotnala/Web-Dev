//Buffering chunks - and forming meaningful data from buffered chunks

const fs = require("fs");
const http = require("http");

const server = http.createServer((req, res) => {

  // 1️⃣ HANDLE POST FIRST
  if (req.url.toLowerCase() === "/submit-details" && req.method === "POST") {
    const actualdata =[];
    req.on("data",(chunk)=>{  // when data arrives
        console.log(chunk); 
        actualdata.push(chunk);
    })
    req.on("end",()=>{  // as incomming data stops
        const parsedData = Buffer.concat(actualdata).toString(); //merging all buffered data
        console.log(parsedData);

        //Conversion of parsed Buffer Data to interpretable json format key value pair
        const params = new URLSearchParams(parsedData);//converst URL Encoded strings to JS entries
        const jsobject = {}; //Declaring Empty JS object
        for(const [key,val] of params.entries()){  //filling entries of params into Empty Js obbject
          jsobject[key]=val;
        }
        //Conversion of Js object to JSON format (for saving data into file or to feed other API)
        console.log("Hello i am a Js object : ", jsobject);
        const jsonobj = JSON.stringify(jsobject);
        fs.writeFileSync("user-details.txt",jsonobj) 


    })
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
