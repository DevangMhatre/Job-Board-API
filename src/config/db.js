const mongoose = require("mongoose");
const dns = require("node:dns/promises");

const connectDB = async () => {
  try {
    dns.setServers(["1.1.1.1", "1.0.0.1"]);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.error("MongoDB connection failed", err);
    process.exit(1);
  }
};

module.exports = connectDB;
