import User from "../models/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomBytes } from "crypto";

//Register

export const createUser = async(req, res) =>{
    try{
        const{ name, email, password } = req.body;

        if(!name || !email || !password){
            return res.status(400).json({message: "All fields are required"});
        }

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: "email already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({ name, email, password: hashedPassword});

        return res.status(201).json({message: "User registered successfully", user})
    }catch (err) {
        return res.status(500).json({message: err.message})
    }
};

//Login 

export const loginUser = async(req, res) =>{
    try{
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({message: "Invalid credentials"});
        }

        const isMatch = await bcrypt.compare(password, user.password);

        console.log("Entered password:", password);
        console.log("Password match: ", isMatch);
        if(!isMatch){
            return res.status(400).json({message: "Invalid credentails"});
        }

        const token = jwt.sign(
            {id: user._id},
            process.env.TOKEN_SECRET_KEY,
            {expiresIn: "1d"}
        );

        return res.status(200).json({
            message: "Login successful",
            token,
        });
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Forgot
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    
    const token = randomBytes(32).toString("hex");

    console.log("Generated token: ", token)
    user.resetToken = token;
    user.resetTokenExpiry = new Date(Date.now() + 15 * 60 * 1000); 

    await user.save();

    console.log("Saved in DB:", user.resetToken)

    const resetLink = `http://localhost:5173/reset-password/${token}`;

    console.log("Reset Link: ", resetLink);

    return res.status(200).json({
      message: "Reset link generated",
      token
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

//Reset
export const resetPassword = async (req, res) => {
  try {

    const { token } = req.params;
    const { password } = req.body;

    console.log("Token:", token);

    const user = await User.findOne({ resetToken: token});

    console.log("User found:", user);

    if(!user){
      return res.status(404).json({ message: "Invalid or expired token" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);



    const allUsers = await User.find({});
    console.log("All tokens in DB:", allUsers.map(u => u.resetToken));
    console.log("All expiry:", allUsers.map(u => u.resetTokenExpiry));

    if (!user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
  return res.status(400).json({ message: "Token expired" });
}

    user.password = hashedPassword;
    user.resetToken = null;
    user.resetTokenExpiry = null ;

    await user.save();

    return res.status(200).json({ message: "Password reset successful" });

  } catch(err){
    return res.status(500).json({ message: err.message });
  }
};

//Get users

export const getAllUsers = async(req, res) =>{
    try{
        const user = await User.find().select("-password");
        if(!user) return res.status(404).json({message: "User not found"});

        return res.status(200).json(user);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Update user

export const updateUser = async(req, res) =>{
    try{
        const {name} = req.body;

        const user = await User.findByIdAndUpdate(req.params.id, {name}, {new:true}).select("-password");

        if(!user) return res.status(404).json({message: "User not found"});

        return res.status(200).json(user);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Delete user

export const deleteUser = async(req, res) =>{
    try{
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user) return res.status(404).json({message: "User not found"});

        return res.status(200).json({message: "User deleted successfully"});
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};