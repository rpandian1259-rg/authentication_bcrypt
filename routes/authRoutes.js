//import express and create a router
const express = require("express");
const router = express.Router();

//import the register and login controller functions
const {registerUser,loginUsers} = require("../controllers/authController");

//create an endpoint for new user registration
router.post("/register",registerUser);
//create an endpoint for existing user login
router.post("/login",loginUsers);

//make the router available to server.js
module.exports = router;
