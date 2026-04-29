import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <h1 className="about-title">
          About <span className="highlight">BookZone</span>
        </h1>
        <p className="about-subtitle">
          BookZone is an online bookstore built with <strong>React.js</strong>.  
          It allows users to explore, search, and shop for books in various categories such as
          Fiction, Educational, and Self-help — all inside a modern, responsive interface.
        </p>
      </section>

      {/* Mission Section */}
      <section className="about-section">
        <h2 className="about-section-title">📖 Our Mission</h2>
        <p className="about-text">
          Our goal is to make reading more accessible and enjoyable for everyone.
          BookZone provides a seamless experience that connects readers with their
          favorite books anytime, anywhere.
        </p>
      </section>

      {/* Technologies Section */}
      <section className="about-section">
        <h2 className="about-section-title">⚙️ Technologies Used</h2>
        <ul className="about-list">
          <li>React.js for building dynamic components</li>
          <li>React Router for navigation</li>
          <li>Context API & LocalStorage for cart management</li>
          <li>HTML5 & CSS3 for responsive layout</li>
          <li>VS Code for development</li>
        </ul>
      </section>

      {/* Developer Section */}
      <section className="about-section">
        <h2 className="about-section-title">👨‍💻 Developer’s Note</h2>
        <p className="about-text">
          BookZone is created as part of a frontend React project to practice
          UI design, component structure, and state management.
        </p>
      </section>

      {/* Contact CTA */}
      <section className="about-section contact-section">
        <p className="about-text">
          Have questions or feedback?{" "}
          <Link to="/contact" className="about-link">
            Contact Us
          </Link>
        </p>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <p>&copy; 2025 BookZone. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
