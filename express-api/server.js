const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to Express API ");
});

app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "Rajat" },
    { id: 2, name: "Sharma" }
  ];
  res.json(users);
});

app.post("/add", (req, res) => {
  const newUser = req.body;
  console.log("New User:", newUser);
  res.status(201).json({ message: "User added!", user: newUser });
});

app.listen(PORT, () => {
  console.log(` Express API running at http://localhost:${PORT}`);
});
