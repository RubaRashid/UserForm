const mongoose = require("mongoose");

const UserData = new mongoose.Schema({
    UserName: {
        type: String,
        required: true
    },
    Email: {
        type: String,
        required: true,
        unique: true
    },
    CreatedDate: {
        type: Date,
        default: Date.now
    }
});

const userModel = mongoose.model("Users", UserData);

module.exports = userModel;