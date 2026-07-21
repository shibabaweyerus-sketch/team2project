

import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav>
      <h2>AI Job Matching</h2>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/jobs">Find Jobs</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>

     <Link to="/login">Login</Link>
<Link to="/register">Register</Link>
    </nav>
  );
}

export default Navbar;