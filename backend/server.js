const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Authentication System API is running");
});

// Connect to MongoDB before handling API requests.
// Reuse the connection across serverless function invocations.
let dbConnectionPromise;

async function connectDB() {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    if (!dbConnectionPromise) {
        dbConnectionPromise = mongoose.connect(process.env.MONGO_URI)
            .catch((error) => {
                dbConnectionPromise = null;
                throw error;
            });
    }

    await dbConnectionPromise;
}

// This middleware MUST run before the API routes.
app.use("/api", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        res.status(500).json({ message: "Database connection failed" });
    }
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// Start a local HTTP server only when running this file directly.
// Vercel imports and serves the exported Express app itself.
if (require.main === module && !process.env.VERCEL) {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log("Server running on port " + PORT);
    });
}

module.exports = app;
