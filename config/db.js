const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Pokemon Database connected");
  } catch (err) {
    console.log("Database connection error:", err);
  }
};

module.exports = connectDb;
