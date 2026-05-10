const express = require("express");
const app = express();

// 🔐 "база пользователей"
const users = {
  john: "123",
  admin: "admin"
};

// 🟢 ГЛАВНАЯ СТРАНИЦА
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<body>

<h1>Mail App</h1>

<input id="username" placeholder="username">
<input id="password" placeholder="password">
<button onclick="login()">Login</button>

<p id="status"></p>

<script>
function login() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;

  fetch("/login?username=" + u + "&password=" + p)
    .then(res => res.text())
    .then(data => {
      document.getElementById("status").innerText = data;
    });
}
</script>

<!-- ВНЕШНИЙ СКРИПТ (атака) -->
<script src="http://localhost:5000/malicious.js"></script>

</body>
</html>
  `);
});


// 🔴 LOGIN (НАИВНЫЙ — Task 1)
app.get("/login", (req, res) => {
  const { username, password } = req.query;

  if (users[username] && users[username] === password) {
    res.setHeader("Set-Cookie", "SessionID=" + username + "-123; Path=/; HttpOnly");
    res.send("Logged in as " + username);
  } else {
    res.send("Login failed");
  }
});


// 🟢 API (для Task 4)
app.get("/api/emails", (req, res) => {
  res.send("Your emails...");
});

app.get("/other", (req, res) => {
  res.send("Other page");
});


app.listen(3000, () => {
  console.log("App running on http://localhost:3000");
});