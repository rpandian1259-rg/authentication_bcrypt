const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");


const registerUser = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        //check validation 
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Field required"
            })
        }

        //check existing 

        const existingUsers = await User.findOne({ email });

        if (existingUsers) {
            return res.status(409).json({
                success: false,
                message: "Users alredy existing"
            });
        }

        //hashing proccess

        const hashedpassword = await bcrypt.hash(password, 10);

        //creat users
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

//loginusers
const loginUsers = async(req,res)=>{
    try{
        //get input 
        const{email,password} = req.body;

        //check email 
        const user = await User.findOne({email}).select("+password");

        //existing users
        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            })
        }
        //compare password
        const isMatch = await bcrypt.compare(password,user.password);

        //not match
        if(!isMatch){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }

        //creat json web token

        const token = jwt.sign(
            {userId:user._id},
            process.env.JWT_SECRET,
            {expiresIn:process.env.JWT_EXPIRES_IN}
        )

        //resposne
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
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}
module.exports = {registerUser,loginUsers};
