 // Controller for handling URL scan requests.
// It receives the URL from the client,
// sends it to the URL analyzer,
// and returns the analysis result.

const { analyzeURL } = require("../services/urlAnalyzer");

const scanURL = async (req, res) => {
    try {
        const { url } = req.body;

        // Check whether the user provided a URL
        if (!url) {
            return res.status(400).json({
                success: false,
                message: "URL is required"
            });
        }

        // Analyze the submitted URL
        const analysis = analyzeURL(url);

        // Return the analysis to the client
        return res.status(200).json({
            success: true,
            url,
            analysis
        });

    } catch (error) {
        console.error("URL scan error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to analyze the URL"
        });
    }
};

module.exports = {
    scanURL
}; 