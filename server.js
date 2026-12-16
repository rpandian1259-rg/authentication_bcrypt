require("dotenv").config();
const connectDB = require("./config/db");

const express = require("express");
const app = express();
const authRoutes = require("./routes/authRoutes");


//middleware
app.use(express.json());

app.use("/auth", authRoutes);

//connecting server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`server running on ${PORT}`)
    });
};

startServer();
