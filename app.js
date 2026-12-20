const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoutes");

// Honor X-Forwarded-Proto from one reverse proxy so req.secure is true on HTTPS.
app.set("trust proxy", 1);

//middleware
app.use(express.json());
app.use(cookieParser());

//use authentication routes at /api/auth
app.use("/api/auth", authRoutes);

//routes
app.get("/", (req, res) => {
  res.send("Blog API is running");
});
module.exports = app;
