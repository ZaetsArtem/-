const express = require("express");
const app = express();

const config = require("./config.json");

// 🔐 ХЕШ (для v1.0.0)
const HASH = "kJqjlnPfgbv+VxKhCQuDbrsEeR1Hj67uv2dnuO0mtvw=";

app.get("/", (req, res) => {
  if (config.mode === "mode-insecure") {
    // ❌ БЕЗ SRI
    res.send(`
<!DOCTYPE html>
<html>
<head><title>Mail App</title></head>
<body>
<h1>Mail App (NO SRI)</h1>

<script src="http://localhost:7000/react-mock.js"></script>

</body>
</html>
    `);
  }

  if (config.mode === "mode-sri-active") {
    // 🔐 С SRI
    res.send(`
<!DOCTYPE html>
<html>
<head><title>Mail App</title></head>
<body>
<h1>Mail App (SRI PROTECTED)</h1>

<script
  src="http://localhost:7000/react-mock.js"
  integrity="${HASH}"
  crossorigin="anonymous">
</script>

</body>
</html>
    `);
  }
});

app.listen(3000, () => {
  console.log("App running on http://localhost:3000");
});