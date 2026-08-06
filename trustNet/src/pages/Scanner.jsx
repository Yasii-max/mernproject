 function Scanner() {
  return (
    <section className="scanner-page">
      <div className="scanner-container">

        <h1>TrustNet Link Scanner</h1>

        <p className="scanner-text">
          Check whether a website is safe before clicking on it. Paste the URL
          below and analyze it for potential phishing or scam risks.
        </p>

        <div className="scan-box">
          <input
            type="text"
            placeholder="https://example.com"
          />

          <button>Scan URL</button>
        </div>

        <div className="result-card">
          <h2>Scan Result</h2>

          <p><strong>Status:</strong> Waiting for Scan...</p>

          <p><strong>Risk Level:</strong> --</p>

          <p>
            Enter a website URL and click <strong>Scan URL</strong> to begin the
            analysis.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Scanner;