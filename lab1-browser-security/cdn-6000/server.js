const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

console.log("CDN running on 6000");

app.get("/react-mock.js", (req, res) => {
  res.send(`console.log("React v1.0.0 loaded from CDN (Port 6000)")`);
});

app.get("/theme.css", (req, res) => {
  res.type("text/css");
  res.send(`
    #username { color: blue; font-weight: bold; }
    .logo-container img { width: 100px; }
  `);
});

app.get("/logo.png", (req, res) => {
  res.sendFile(__dirname + "/logo.png");
});

app.listen(6000);