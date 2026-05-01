const express = require("express");
const app = express();
const PORT = 3000;

let users = [];
let nextId = 1;

app.use(express.json());

app.use((req, res, next) => {
  const now = new Date().toLocaleTimeString();
  console.log(`Request received at: ${now}`);
  console.log(`${req.method} ${req.url}`);
  next();
});

const currentTime = () => new Date().toISOString();

app.get("/", (req, res) => {
  res.json({ message: "Server Running", time: currentTime() });
});

app.get("/users", (req, res) => {
  res.json({ message: "Users fetched successfully", users, time: currentTime() });
});

app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "User not found", time: currentTime() });
  }
  res.json({ message: "User found", user, time: currentTime() });
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and email are required",
      time: currentTime(),
    });
  }

  const duplicate = users.find((u) => u.email === email);
  if (duplicate) {
    return res.status(409).json({
      message: "A user with this email already exists",
      time: currentTime(),
    });
  }

  const newUser = { id: nextId++, name, email };
  users.push(newUser);

  res.status(201).json({
    message: "User added successfully",
    user: newUser,
    time: currentTime(),
  });
});

app.delete("/users/:id", (req, res) => {
  const index = users.findIndex((u) => u.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "User not found", time: currentTime() });
  }

  const deleted = users.splice(index, 1)[0];
  res.json({ message: "User deleted successfully", user: deleted, time: currentTime() });
});


const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "1234";

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields required", time: currentTime() });
  }

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({ message: "Login Success", time: currentTime() });
  }

  res.status(401).json({ message: "Invalid Credentials", time: currentTime() });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
