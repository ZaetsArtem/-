const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(express.json());

// читаем config
const config = JSON.parse(fs.readFileSync("./config.json", "utf8"));
const version = fs.readFileSync("./version.txt", "utf8").trim();

console.log(`[System] Starting ${config.appName} v${version}...`);

let emails = [
  { id: 1, sender: "boss@mail.com", subject: "Hello", body: "Meeting at 10" },
  { id: 2, sender: "news@mail.com", subject: "Update", body: "New system live" }
];

app.get("/emails", (req, res) => {
  res.json(emails);
});

// default mode (без CORS)
if (config.mode === "mode1") {
  app.use(cors());
}

app.listen(3000, () => console.log("App running on 3000"));