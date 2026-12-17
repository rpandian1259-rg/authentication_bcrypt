//import express and create a router
const express = require("express");
const router = express.Router();

//import the register and login controller functions
const { registerUser, loginUsers } = require("../controllers/authController");

//create an endpoint for new user registration
router.post("/api/register", registerUser);
//create an endpoint for existing user login
router.post("/api/login", loginUsers);

module.exports = router;
