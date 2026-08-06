import { Link } from "react-router-dom";
import "../Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <h1>TrustNet</h1>
      </div>

      <nav className="nav">
        <ul>
         <li><Link to="/">Home</Link></li>
         <li><Link to="/scanner">Scanner</Link></li>
         <li><Link to="/report">Report</Link></li>
         <li><Link to="/safetytips">Safety Tips</Link></li>
         <li><Link to="/contact">Contact</Link></li>
          
        </ul>
      </nav>
    </header>
  );
}

export default Header;