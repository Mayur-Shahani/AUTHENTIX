require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");

async function makeAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const user = await User.findOneAndUpdate(
            { email: "test@example.com" },
            { $set: { role: "Admin" } },
            { new: true }
        );

        if (!user) {
            console.log("User not found");
        } else {
            console.log("Admin account created successfully");
            console.log("Email:", user.email);
            console.log("Role:", user.role);
        }
    } catch (error) {
        console.log(error.message);
    } finally {
        await mongoose.disconnect();
    }
}

makeAdmin();
