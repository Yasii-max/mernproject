 /*
This file defines the URL scanning API for TrustNet.
It receives a URL from the frontend, sends it to the URL analysis
engine, and returns the security result to the client.
*/

const express = require("express");
const analyzeURL = require("../services/urlAnalyzer");

const router = express.Router();

// Scan a URL for suspicious security indicators
router.post("/scan", (req, res) => {
  const { url } = req.body;

  // Check whether the user provided a URL
  if (!url) {
    return res.status(400).json({
      success: false,
      message: "URL is required"
    });
  }

  // Analyze the URL
  const result = analyzeURL(url);

  // Send the security analysis to the client
  res.json({
    success: true,
    url: url,
    analysis: result
  });
});

module.exports = router;