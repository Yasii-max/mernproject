 function SafetyTips() {
  return (
    <section className="safety">
      <div className="safety-container">

        <h1>Cyber Safety Tips</h1>

        <p className="safety-text">
          Follow these simple practices to protect yourself from online scams,
          phishing attacks, and cyber threats.
        </p>

        <div className="tips-grid">

          <div className="tip-card">
            <h2>🔗 Verify Every Link</h2>
            <p>Always check the website URL before clicking any suspicious link.</p>
          </div>

          <div className="tip-card">
            <h2>🔒 Use Strong Passwords</h2>
            <p>Create unique passwords and never reuse the same password.</p>
          </div>

          <div className="tip-card">
            <h2>📩 Beware of Phishing</h2>
            <p>Never share OTPs, passwords, or bank details through emails or messages.</p>
          </div>

          <div className="tip-card">
            <h2>🛡 Enable Two-Factor Authentication</h2>
            <p>Add an extra layer of protection to your online accounts.</p>
          </div>

          <div className="tip-card">
            <h2>💻 Keep Software Updated</h2>
            <p>Update your operating system, browser, and antivirus regularly.</p>
          </div>

          <div className="tip-card">
            <h2>🚨 Report Suspicious Activity</h2>
            <p>If you notice a scam or fake website, report it immediately.</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default SafetyTips;