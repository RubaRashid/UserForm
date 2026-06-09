let express = require("express");
let mongoose= require("mongoose");
require("dotenv").config;
let app = express();


let connection = mongoose.connect(Process.env.URL).then(()=>{
    console.log("MongoDB Connected Successfuly");
    
})
