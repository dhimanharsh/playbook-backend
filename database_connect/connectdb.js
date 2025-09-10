const mongoose = require("mongoose");

const connectdb = async () => {
  try {
    const LocalUrl = process.env.LOCAL_URL;
    const LiveUrl = process.env.MONGO_URL;
    await mongoose.connect(LocalUrl);
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
  }
};

module.exports = connectdb;
