//tweetRoute.js
const express = require("express");
const router = express.Router();
const Tweet = require("../models/Tweet");
const User = require("../models/User");

router.post("/", async (req, res) => {
  try {
    const { userId, tweet } = req.body;

    // Check for missing fields
    if (!userId || !tweet) {
      return res.status(400).json({ error: "userId and tweet are required" });
    }

    // Check if user exists
    const userExists = await User.findById(userId);
    if (!userExists) {
      return res.status(404).json({ error: "User not found" });
    }

    // Create and save tweet
    const newTweet = new Tweet({
        userId, 
        tweet,
        tweetedAt: new Date()
    });

    await newTweet.save();
    res.status(201).json({ message: "✅ Tweet posted", tweet: newTweet });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all tweets by a specific user
router.get("/user/:userId", async (req, res) => {
  try {
    const tweets = await Tweet.find({ userId: req.params.userId }).sort({ tweetedAt: -1 });
    res.json(tweets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;