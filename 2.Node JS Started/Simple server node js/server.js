const http = require("http");
const fs = require("fs");

const myserver = http.createServer((req, res) => {
  //to end server **process.exit();**
  const url = req.url;
  const method = req.method;

  if (url === "/") {
    res.write("<html>");
    var ss = '<form action="/message" method="POST" >';
    ss += '<input type="text" name="message">';
    ss += '<button type="submit">';
    ss += "Post</button></form>";
    res.write(ss);
    res.write("</html>");
    return res.end();
  }

  if (url === "/message" && method === "POST") {
    const body = [];

    req.on("data", (chunk) => {
      body.push(chunk);
    });

    req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      //console.log(parsedBody);
      const message = parsedBody.split("=")[1];
      fs.writeFileSync("message.txt", message + "gg", (err) => {
        res.statusCode = 302;
        res.setHeader("Location", "/");
        return res.end();
      });
    });
  }

  res.setHeader("Content-type", "text/html");
  res.write("<html>");
  res.write("<h1> Hello fahad </h1>");
  res.write("</html>");
  return res.end();
});

myserver.listen(5959);
