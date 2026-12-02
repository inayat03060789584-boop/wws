import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="site-navbar">
      <nav className="nav">
        <Link to="/" className="nav-logo">
          <span className="nav-logo-title">OTTOMAN EMPIRE</span>
          <span className="nav-logo-sub">1299 – 1922</span>
        </Link>

        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/sultan" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Sultan History
            </NavLink>
          </li>
          <li>
            <NavLink to="/war" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Wars
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
