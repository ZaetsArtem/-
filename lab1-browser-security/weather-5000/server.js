const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const mode = process.argv.includes("--mode=breach1") ? "breach1" : "default";

console.log("Weather mode:", mode);

app.get("/weather.js", (req, res) => {
  if (mode === "breach1") {
    return res.send(`
      alert("HACKED: I can see your cookies: " + document.cookie +
      " and User: " + document.getElementById('username').innerText);
    `);
  }

  res.send(`console.log("Weather: +22°C")`);
});

app.listen(5000);