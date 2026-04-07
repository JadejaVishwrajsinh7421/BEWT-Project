require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');

async function test() {
  await connectDB();
  const normalizedEmail = "admin@darshan.ac.in".trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select("+password");
  if (!user) {
    console.log("User not found!");
  } else {
    console.log("User found:", user.email, user.role);
    console.log("Hashed password from DB:", user.password);
    const isMatch = await user.comparePassword("Admin@123");
    console.log("Password match:", isMatch);
  }
  process.exit(0);
}
test().catch(console.error);
