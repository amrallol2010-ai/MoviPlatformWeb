const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
    origin: "https://amrallol2010-ai.github.io"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("MOVi Backend is running 🚀");
});

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        message: "MOVi Backend is working"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`MOVi Backend running on port ${PORT}`);
});
