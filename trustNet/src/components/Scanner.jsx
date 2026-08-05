 function Scanner() {
  return (
    <section
      style={{
        textAlign: "center",
        padding: "80px 20px",
      }}
    >
      <h1>Check if a Link is Safe</h1>

      <p style={{ marginTop: "15px" }}>
        Scan suspicious URLs and stay protected from phishing attacks.
      </p>

      <input
        type="text"
        placeholder="Paste URL here..."
        style={{
          width: "350px",
          padding: "12px",
          marginTop: "30px",
          borderRadius: "8px",
        }}
      />

      <br />

      <button
        style={{
          marginTop: "20px",
          padding: "12px 30px",
          background: "#38bdf8",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Scan Now
      </button>
    </section>
  );
}

export default Scanner;