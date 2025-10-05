const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../schemas/models");

const router = express.Router();

// Secret key for JWT (in a real app, store this in environment variables)
const JWT_SECRET = "supersecretkey";

// Register a new user
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    let userInfo = await UserModel.findOne({
      username,
    });
    if (userInfo) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    let options = { ...req.body, password: hashedPassword };
    await UserModel.create(options);
    res.status(201).json({ message: "User registered successfully" });
  } catch (e) {
    return res.status(400).json({ message: e.stack });
  }
});

// Login and generate JWT token
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  let userInfo = await UserModel.findOne({
    username,
  });
  if (!userInfo) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  // Check the password
  const isMatch = await bcrypt.compare(password, userInfo.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  // Generate a JWT token
  const token = jwt.sign(
    { id: userInfo.id, username: userInfo.username },
    JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );

  res.json({ token });
});

module.exports = router;
