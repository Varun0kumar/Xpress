const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    email: { 
       type: String,
      required: false, 
      unique: true, 
      lowercase: true
    },
    joinedAt: {
      type: Date,
      default: Date.now,
    },
    bio: {
      type: String,
      default: "",
    }
},
  { strict: false} // allow fields not defined in the schema to be saved to the database
);

module.exports = mongoose.model("User", userSchema);
