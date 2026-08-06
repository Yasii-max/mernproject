 function Report() {
  return (
    <section className="report">
      <div className="report-container">

        <h1>Report a Scam</h1>

        <p className="report-text">
          Help make the internet safer by reporting suspicious websites,
          phishing links, fake messages, or online fraud.
        </p>

        <form className="report-form">

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="text"
            placeholder="Suspicious Website URL"
          />

          <select>
            <option>Select Scam Type</option>
            <option>Phishing</option>
            <option>Fake Shopping Website</option>
            <option>Job Scam</option>
            <option>Bank Fraud</option>
            <option>Social Media Scam</option>
            <option>Other</option>
          </select>

          <textarea
            rows="5"
            placeholder="Describe what happened..."
          ></textarea>

          <button type="submit">
            Submit Report
          </button>

        </form>

      </div>
    </section>
  );
}

export default Report;