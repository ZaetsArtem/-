const express = require("express");
const app = express();

let mode = "normal"; // normal | breach

app.get("/mode/:m", (req, res) => {
  mode = req.params.m;
  res.send("CDN mode: " + mode);
});

app.get("/react-mock.js", (req, res) => {
  res.setHeader("Content-Type", "application/javascript");

  if (mode === "breach") {
    res.send(`alert("CRITICAL: CDN Compromised! Stealing data...");`);
  } else {
    res.send(`console.log("React v1.0.0 loaded from CDN");`);
  }
});

app.listen(7000, () => {
  console.log("CDN running on http://localhost:7000");
});