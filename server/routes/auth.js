import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();
router.post("/signup", async (req, res) => {
    try{
        const {name, email, password} = req.body;
        if(!name || !email || !password || password.length < 6){
            return res.status(400).json({message: "Enter name, email and a password of 6+ characters"});
        }
        const hashed = await bcrypt.hash(password, 10);
        await User.create({name, email, password: hashed});
        res.status(201).json({message: "Signup successful"});  
    }
    catch(err){
        if(err.code === 11000){
            return res.status(409).json({message: "Email already registered"});
        }
        res.status(500).json({message: "Something went wrong"});
    }
});

router.post("/login", async (req, res) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email: String(email).toLowerCase()});
        const Match = user && await bcrypt.compare(String(password), user.password);
        if(!Match){
            return res.status(401).json({message: "Wrong email or password"});
        }
        const token = jwt.sign({id: user._id, role : user.role}, process.env.JWT_SECRET, {expiresIn: "1d"});
        res.status(200).json({message: "Login successful", token, name: user.name, role: user.role});
    }
    catch(err){
        res.status(500).json({message: "Something went wrong"});
    }
});

export default router;