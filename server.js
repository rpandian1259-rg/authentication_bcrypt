//load environment variables from .env
require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

//connect to MongoDB before starting the server
const startServer = async () => {
  await connectDB();

  //start listening for requests
  app.listen(PORT, () => {
    console.log(`server running on ${PORT}`);
  });
};

startServer();
