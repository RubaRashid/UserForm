const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        console.log("DB URL:", process.env.URL);
        await mongoose.connect(process.env.URL);

        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.log("MongoDB Connection Error:", error);
        process.exit(1);
    }
};

module.exports = connectDB;