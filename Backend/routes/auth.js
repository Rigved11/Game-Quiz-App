const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

router.post("/register", async(req,res)=>{

const hashed = await bcrypt.hash(req.body.password,10);

const user = new User({

username:req.body.username,
password:hashed

});

await user.save();

res.json({message:"User registered"});

});


router.post("/login", async(req,res)=>{

const user = await User.findOne({username:req.body.username});

if(!user) return res.json({error:"User not found"});

const valid = await bcrypt.compare(req.body.password,user.password);

if(!valid) return res.json({error:"Invalid password"});

const token = jwt.sign({id:user._id},"secret");

res.json({token,user});

});

module.exports = router;