//import mongoose to define the user model
const mongoose = require("mongoose");

//describe the fields saved for each user
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,

      unique: true,
    },
    password: {
      type: String,
      required: true,
      //hide the password unless a query asks for it
      select: false,
    },
    refreshTokenHash: {
      type: String,
      select: false,
    },
  },
  //automatically add createdAt and updatedAt dates
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);
module.exports = User;
