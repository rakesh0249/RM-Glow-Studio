import { useState } from "react";
import { Menu, X, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/a_high.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Offers", path: "/offers" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO */}
        <Link to="/" className="brand" onClick={closeMenu}>
          <img
            src={logo}
            alt="RM Glow Studio"
            className="brand-logo"
          />
        </Link>

        {/* NAV LINKS */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}

          {/* MOBILE BOOK BUTTON */}
          <Link
            to="/booking"
            className="mobile-book"
            onClick={closeMenu}
          >
            <CalendarDays size={17} />
            Book Appointment
          </Link>
        </div>

        {/* DESKTOP BOOK BUTTON */}
        <Link to="/booking" className="book-btn">
          <CalendarDays size={17} />
          Book Appointment
        </Link>

        {/* MOBILE MENU */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;