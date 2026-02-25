const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const SECRET = "mysecret";

// Fake user
let user = {
  email: "test@gmail.com",
  password: ""
};

// Hash password once
(async () => {
  user.password = await bcrypt.hash("12345", 10);
})();

// Login API
app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  if (email !== user.email) {
    return res.json({ message: "Wrong Email" });
  }

  const checkPassword = await bcrypt.compare(password, user.password);

  if (!checkPassword) {
    return res.json({ message: "Wrong Password" });
  }

  const token = jwt.sign({ email }, SECRET);

  res.json({ message: "Login Success", token });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});