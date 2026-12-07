const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { UserModel } = require("../model/UserModel");
const { seedDatabase } = require("../utils/seedDatabase");

async function migratePasswords() {
  try {
    const users = await UserModel.find({});
    for (const user of users) {
      if (user.password && !user.password.startsWith("$2")) {
        console.log(`Hashing password for user: ${user.email}`);
        const hash = await bcrypt.hash(user.password, 12);
        await UserModel.updateOne(
          { _id: user._id },
          { $set: { password: hash } }
        );
      }
    }
  } catch (err) {
    console.error("Password migration failed:", err);
  }
}

async function connectDB(mongoUri) {
  try {
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");
    await migratePasswords();
    await seedDatabase();
    console.log("MongoDB seed check completed.");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

module.exports = { connectDB };
