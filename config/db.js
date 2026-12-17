//import mongoose to connect to MongoDB
const mongoose = require("mongoose");

//connect to the database using the URI from .env
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        //show a message when the connection succeeds
        console.log("mongoDB connected successfully ");
    } catch (error) {
        //show the connection error and stop the app
        console.log("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
}

//make the connection function available to server.js
module.exports = connectDB;
