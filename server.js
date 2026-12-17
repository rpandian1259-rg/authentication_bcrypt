//load environment variables from .env
require("dotenv").config();

//import the database connection function
const connectDB = require("./config/db");

//import express and create the app
const express = require("express");
const app = express();

//import the authentication routes
const authRoutes = require("./routes/authRoutes");


//read incoming request data as JSON
app.use(express.json());

//use authentication routes at /auth
app.use("/auth", authRoutes);

//use the port from .env or default to 5000
const PORT = process.env.PORT || 5000;

//connect to MongoDB before starting the server
const startServer = async () => {
    await connectDB();

    //start listening for requests
    app.listen(PORT, () => {
        console.log(`server running on ${PORT}`)
    });
};

startServer();
