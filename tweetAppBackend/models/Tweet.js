const mongoose = require("mongoose");

const tweetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  tweet: {
    type: String,
    required: true
  },
  tweetedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Tweet", tweetSchema);