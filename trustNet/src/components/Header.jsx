import "../Header.css";

function Header() {


    return(
        <header className="header">
            <div className="logo"> trustNet </div>
            <nav className="nav">
                <a href="#">Home</a>
                <a href="#">How It Works</a>
                <a href="#">Safety Tips</a>
                <a href="#">About</a>

            </nav>
            <button className="scan-button">Scan a Link</button>
        </header>
    );
}
export default Header;