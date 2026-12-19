//import express and create a router
const express = require("express");
const router = express.Router();

//import the register and login controller functions
const { registerUser, loginUsers, refreshaccessToken, logoutUser } = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUsers);
router.post("/refresh", refreshaccessToken);
router.post("/logout", logoutUser);

module.exports = router;
