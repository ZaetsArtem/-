const express = require("express");
const app = express();

const config = require("./config.json");

// CSP STRICT MODE
if (config.mode === "csp-strict") {
  app.use((req, res, next) => {
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self';"
    );
    next();
  });
}

// CSP BALANCED MODE
if (config.mode === "csp-balanced") {
  app.use((req, res, next) => {
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; img-src *; style-src *; script-src 'self' http://localhost:4000 http://localhost:6000;"
    );
    next();
  });
}

app.get("/", (req, res) => {
  res.send("CSP Lab is running");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});