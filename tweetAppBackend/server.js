const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const tweetRoutes = require("./routes/tweetRoutes");

const app = express();

// Parse JSON body
app.use(express.json());
app.use(cors());

//MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/tweetapp")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB Error:", err));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/tweets", tweetRoutes);

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
