let mongoose = require("mongoose");
let schema = mongoose.schema;
let UserData =schema(
    {
        UserName:{
            type: String,
            required: true
        },
        Email:{
            type:String,
            required: true,
            unique : true
        },
        CreatedDate:{
            type: Date,
            required:true
        }

    }
);
let userModel = mongoose.Model("Users",UserData);
module.exports= userModel;