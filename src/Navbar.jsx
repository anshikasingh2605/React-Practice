import { Link } from "react-router-dom";
import './App.css';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/home" className="nav-link">Home</Link>
      <Link to="/form" className="nav-link">Form</Link>
      <Link to="/todo" className="nav-link">Todo</Link>
      <Link to="/clock" className="nav-link">DigitalClock</Link>
      <Link to="/progress" className="nav-link">Progress</Link>
      <Link to="/star" className="nav-link">Star</Link>
      

      <Link to="/profile" className="nav-link">Profile</Link>
    </nav>
  );
}

export default Navbar;
