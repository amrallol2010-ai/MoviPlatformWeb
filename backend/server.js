const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors({
    origin: "https://amrallol2010-ai.github.io",
    credentials: true
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "MOVi Backend is running 🚀"
    });
});

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        message: "MOVi Backend is working"
    });
});

// مسارات الحسابات
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;

async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`MOVi Backend running on port ${PORT}`);
    });
}

startServer();
