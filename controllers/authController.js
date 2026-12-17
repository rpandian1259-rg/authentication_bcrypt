//import bcrypt to hash and compare passwords
const bcrypt = require("bcrypt");
//import jsonwebtoken to create login tokens
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
//import the User model to read and save user records
const User = require("../models/user");

const registerUser = async (req, res) => {
  try {
    //get name, email, and password from the request body
    const { name, email, password } = req.body;

  
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Field required",
      });
    }

    //look for an account that already uses this email

    const existingUsers = await User.findOne({ email });

    if (existingUsers) {
      return res.status(409).json({
        success: false,
        message: "Users alredy existing",
      });
    }

    //hash the password before saving it

    const hashedpassword = await bcrypt.hash(password, 10);

    //create the new user in the database
    const user = await User.create({
      name,
      email,
      password: hashedpassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already Exists",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

//handle login for an existing user
const loginUsers = async (req, res) => {
  try {
    //get email and password from the request body
    const { email, password } = req.body;

    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Field required",
      });
    }

    //find the user and include the hidden password hash
    const user = await User.findOne({ email }).select("+password");

    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    //compare the submitted password with the saved hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    //generate accesstoken 

    const accessToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "15m",
    });

    //generate refreshtoken
    const refreshToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "2d" },
    );

    //hash refere token 
    const refreshTokenHash = crypto
        .createHash("sha256")
        .update(refreshToken)
        .digest("hex")

    // store hashing in refreshtoken
        user.refreshTokenHash = refreshTokenHash;
        await save();



        // Store Refresh Token in Cookie
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 2 * 24 * 60 * 60 * 1000
        });

    //send the token and basic user details
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
   
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { registerUser, loginUsers };
