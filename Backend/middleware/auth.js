require("dotenv").config();
const express = require("express");
const jwt = require("jsonwebtoken");
const app=express()
const authenticateJWT=(req,res,next)=>{
    const authHeader=req.headers.authorization
    if(!authHeader)
    {
        res.status(401).json({message:"Authorization header missing"})
    }
    const token=authHeader.split(' ')[1]
    if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }
  try{
    const decoded=jwt.verify(token,process.env.JWT_KEY)
   req.user=decoded
    next();
  }
  catch(err)
  {
     return res.status(403).json({ message: "Invalid or expired token" });

  }
}
module.exports=authenticateJWT;