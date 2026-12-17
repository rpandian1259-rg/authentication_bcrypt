//import bcrypt to hash and compare passwords
const bcrypt = require("bcrypt");
//import jsonwebtoken to create login tokens
const jwt = require("jsonwebtoken");
//import the User model to read and save user records
const User = require("../models/user");


const registerUser = async (req, res) => {
    try {

        //get name, email, and password from the request body
        const { name, email, password } = req.body;

        //check that all required fields are present
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Field required"
            })
        }

        //look for an account that already uses this email

        const existingUsers = await User.findOne({ email });

        if (existingUsers) {
            return res.status(409).json({
                success: false,
                message: "Users alredy existing"
            });
        }

        //hash the password before saving it

        const hashedpassword = await bcrypt.hash(password, 10);

        //create the new user in the database
        const user = await User.create({
            name,
            email,
            password: hashedpassword
        });

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already Exists"
            })
        }
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }

};

//handle login for an existing user
const loginUsers = async(req,res)=>{
    try{
        //get email and password from the request body
        const{email,password} = req.body;

          //check that all required fields are present
        if ( !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Field required"
            })
        }

        //find the user and include the hidden password hash
        const user = await User.findOne({email}).select("+password");

        //return an error if the email is not registered
        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            })
        }
        //compare the submitted password with the saved hash
        const isMatch = await bcrypt.compare(password,user.password);

        //return an error if the password does not match
        if(!isMatch){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }

        //create a token containing the user's id

        const token = jwt.sign(
            {userId:user._id},
            process.env.JWT_SECRET,
            {expiresIn:process.env.JWT_EXPIRES_IN}
        )

        //send the token and basic user details
        return res.status(200).json({
            success:true,
            message:"Login successful",
            data:token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })
    }catch (error){
        //send a server error if login could not be completed
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}
//make both controller functions available to the routes
module.exports = {registerUser,loginUsers};
