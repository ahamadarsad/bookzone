// src/components/Header.jsx
import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      {/* Logo Section */}
      <div className="nav-left">
        <img src="/booklogo.jpg" className="logo" alt="Book Zone" />
        <span className="brand-name">Book Zone</span>
      </div>

      {/* Hamburger Icon (Mobile) */}
      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navigation Links */}
      <nav className={`nav-center ${menuOpen ? "active" : ""}`}>
        <NavLink to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
          Home
        </NavLink>

        <NavLink to="/books" className="nav-link" onClick={() => setMenuOpen(false)}>
          Books
        </NavLink>

        <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
          About
        </NavLink>

        <NavLink to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
          Contact
        </NavLink>

        <NavLink to="/cart" className="nav-link" onClick={() => setMenuOpen(false)}>
          <span className="cart-icon">🛒</span> Cart
        </NavLink>

        {/* Mobile Login button */}
        <Link to="/login" className="login-btn mobile-login" onClick={() => setMenuOpen(false)}>
          Login
        </Link>
      </nav>

      {/* Desktop Login Button */}
      <div className="nav-right">
        <Link to="/login" className="login-btn desktop-login">
          Login
        </Link>
      </div>
    </header>
  );
};

export default Header;
