const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/support", (req, res) => {
  res.json({ message: "No new messages" });
});

console.log("Support running on 4000");

app.listen(4000);