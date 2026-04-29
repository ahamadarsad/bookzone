// src/components/Footer.jsx

import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-main">

        {/* About Section */}
        <div className="footer-about">
          <h3>BookZone</h3>
          <p>
            Your one-stop destination for every book lover.
            Explore thousands of books across genres and categories.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/books">Books</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Support Links */}
        <div className="footer-links">
          <h4>Support</h4>
          <a href="/">FAQ</a>
          <a href="/">Return Policy</a>
          <a href="/">Privacy Policy</a>
          <a href="/">Terms & Conditions</a>
        </div>

        {/* Social Icons */}
        <div className="footer-social">
          <h4>Stay Connected</h4>

          <div className="icons">

            <a href="#" className="icon fb">
              <i className="fab fa-facebook-f"></i>
              <span>Facebook</span>
            </a>

            <a href="#" className="icon ig">
              <i className="fab fa-instagram"></i>
              <span>Instagram</span>
            </a>

            <a href="#" className="icon tw">
              <i className="fab fa-twitter"></i>
              <span>Twitter</span>
            </a>

          </div>
        </div>

      </div>

      {/* Bottom Strip */}
      <div className="footer-bottom">
        © 2025 BookZone | All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;
