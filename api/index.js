const express = require("express");
const mongoose=require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

mongoose.connect(process.env.MONGO).then(()=>{
    console.log("DB connected");
}).catch((err)=>{
    console.log("Error: "+err);
})


const app=express();

app.listen(3000, ()=>{
    console.log("Server Running on Port 3000")
})