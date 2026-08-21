/*
This file sets up the basic backend server for the TrustNet CyberShield
MERN project. It creates an Express server, enables communication between
the React frontend and backend using CORS, and allows the server to process
JSON data. It also includes a test route to verify that the API is running
correctly. This server will later support URL security analysis, risk scoring,
scan history, MongoDB integration, and cyber-awareness features.
*/
const scanRoutes = require("./routes/scanRoutes");

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
//url security scanner route
app.use("/api", scanRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "TrustNet CyberShield API is running 🛡️",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`TrustNet backend running on port ${PORT}`);
});