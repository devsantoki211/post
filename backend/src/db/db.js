const mongoose = require("mongoose");

async function connectDB() {
    // Note how /pls is now placed BEFORE the ? question mark
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
}

module.exports = connectDB;
