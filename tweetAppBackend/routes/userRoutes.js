// userRoutes.js
const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const router = express.Router();

// SIGNUP
router.post("/", async (req, res) => {
  try {
    const existingUser = await User.findOne({ username: req.body.username });
    if (existingUser) {
      return res.status(400).json({ error: "Username already exists" });
    }
    const hashedPassword = await bcrypt.hash(req.body.password, 8);
    const newUser = await User.create({
      username: req.body.username,
      password: hashedPassword,
      email: req.body.email,
      joinedAt: new Date()
    });// creates a new safeUser object containing all properties except the password, 
    const { password: _, ...safeUser } = newUser.toObject();//which is effectively discarded, ensuring sensitive data isn't sent to the frontend.
    res.status(201).json({
      message: "User registered successfully",
      user: safeUser
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the user by their email
    const user = await User.findOne({ email }); 

    if (!user) {
        return res.status(400).json({ error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ error: "Invalid email or password" });
    }

    const { password: _, ...safeUser } = user.toObject();

    res.json({ message: "Login successful", user: safeUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// UPDATE USER BIO
router.put("/:id/bio", async (req, res) => {
  try {
    const { id } = req.params;
    const { bio } = req.body;

    if (typeof bio === 'undefined') {
      return res.status(400).json({ error: "Bio field is required" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { bio: bio },
      { new: true, runValidators: true } 
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    const { password: _, ...safeUser } = updatedUser.toObject();
    res.json({ message: "Bio updated successfully", user: safeUser });
  } catch (err) {
    console.error("BIO UPDATE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;