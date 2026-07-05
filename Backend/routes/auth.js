const express=require('express')
const jwt=require("jsonwebtoken")
const authenticateJWT=require("../middleware/auth")
const bcrypt=require("bcrypt")
const User=require('../models/user')
const user = require('../models/user')
const router=express.Router()
//REGISTER
router.post('/register',async(req,res)=>{
    try{
     const {name,email,password}=req.body
     const find = await User.findOne({email})
     if(find){
       return  res.status(409).json({message:"Email already exists"})
     }
     const saltRound=10
     const hashedpassword=await bcrypt.hash(password,saltRound)
     const user=await User.create({
        name,
        email,
        password:hashedpassword
     })
         res.status(201).json({ message: "User Registered Succefully", user });

    }   
    catch(err){
            return res.status(500).json({ message: "Error registering user",error:err.message });


    }
})
//login
router.post('/login',async(req,res)=>{
   
   try{ const {email,password}=req.body
    const user=await User.findOne({email})
    if(!user){
        return res.status(401).json({message:"Email does not match"})
    }
    const matchedpassword=await bcrypt.compare(password,user.password)
     if (!matchedpassword) {
      return res.status(401).json({ message: "Password does not match" });
    }
    const payload={
        userId:user._id,
        email:user.email,
        name:user.name

    }
    const token=jwt.sign(payload,process.env.JWT_KEY,{
        expiresIn:"7d"
    })
res.json({
      message: "Login Succesfull",
      token,
    });
}
catch(err){
    
    return res.status(500).json({ message: "Error logging in",error:err.message});


}})
module.exports=router;