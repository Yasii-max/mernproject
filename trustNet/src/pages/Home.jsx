import "../App.css";




function Home() {
  return (
    <section className="hero">
      <div className="hero-content">

        <p className="tagline">
          Cyber Security • Phishing Detection • Safe Browsing
        </p>

        <h1>
          Check if a <span>Link</span> is Safe
        </h1>

        <p className="hero-text">
              Scan suspicious URLs and stay protected from phishing attacks.
        </p>

        <div className="scanner-box">
          <input
            type="text"
            placeholder="Paste URL here..."
          />

          <button>Scan Now</button>
        </div>

        <p className="scanner-note">
          Stay one step ahead of scammers.
        </p>

      </div>
    </section>
  );
}

export default Home;








/*function Home(){
    return(
        <div>
           <h1>Welcome to TrustNet</h1>
            <p>Stay safe online by checking suspicious links before you click them.</p>
  </div>
    );
}
export default Home;
 ;*/