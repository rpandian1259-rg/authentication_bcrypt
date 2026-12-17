//import mongoose to define the user model
const mongoose = require("mongoose");

//describe the fields saved for each user
const userSchema = new mongoose.Schema({
    name: {
        //store the user's name as text and require it
        type: String,
        required: true
    },
    email: {
        //store the user's email as text and require it
        type: String,
        required: true,
        //do not allow two users to use the same email
        unique: true
    },
    password: {
        //store the password hash as text and require it
        type: String,
        required: true,
        //hide the password unless a query asks for it
        select: false
    }

},
    //automatically add createdAt and updatedAt dates
    { timestamps: true }
);

//create and export the User model
const User = mongoose.model("User", userSchema);
module.exports = User;
