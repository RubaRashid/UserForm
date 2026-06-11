const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const userRoutes = require("./Routes/AuthApiRoutes");

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/api", userRoutes);

app.listen(5000, () => {
    console.log("Server Running On Port 5000");
});