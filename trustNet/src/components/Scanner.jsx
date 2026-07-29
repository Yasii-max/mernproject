function Scanner() {
    return(
        <section className="hero">
            <div className="hero-content">
               <p className="tagline">Your Digital safety companion</p>
            <h1>  
                Stay Safe. <span>Browse Smart.</span>
        </h1>

        <p className="hero-text">
          Check suspicious links before you trust them.
          TrustNet helps you identify potential online scams
          and stay safer online.
        </p>

        <div className="scanner-box">
          <input
            type="text"
            placeholder="Paste a suspicious URL here..."  />

          <button>Scan Link</button>
        </div>

        <p className="scanner-note">
          Your safety matters. Check before you click.
        </p>
        </div>

    </section>
  );
}

export default Scanner;
