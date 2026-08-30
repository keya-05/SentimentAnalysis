import { Router } from 'express';
import { register,login, submitFeedback } from '../controllers/authController';
import express from "express";
import jwt from "jsonwebtoken";
import db from "../config/db";

const router = Router();

router.post('/register',register);  
router.post("/", async (req, res) => {
  const { username, password } = req.body;

  const [rows] = await db.query("SELECT * FROM users WHERE username = ?", [username]);

  if (rows.length === 0) {
    return res.status(401).json({ message: "User not found" });
  }

  const user = rows[0];

  if (user.password !== password) {
    return res.status(401).json({ message: "Invalid password" });
  }

  // ✅ Put username in token
  const token = jwt.sign(
    { username: user.username },
    "secret",
    { expiresIn: "1h" }
  );

  res.json({ token });
});


function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // "Bearer <token>"

  if (!token) return res.sendStatus(401);

  jwt.verify(token, "secret", (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user; // contains { username }
    next();
  });
}

// ✅ Submit feedback using JWT (no need to send username in body)
router.post("/feedback", authenticateToken, async (req, res) => {
  const { feedback } = req.body;
  const username = req.user.username; // extracted from JWT

  try {
    await db.query("INSERT INTO feedback (username, feedback) VALUES (?, ?)", [
      username,
      feedback,
    ]);
    res.status(201).json({ message: "Feedback submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error submitting feedback", error });
  }
});


export default router;
