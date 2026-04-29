import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Your message has been sent successfully! (Demo only)");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-container">
      
      {/* Contact Form */}
      <div className="contact-card">
        <h2 className="contact-title">
          Contact <span className="highlight">BookZone</span>
        </h2>
        <p className="contact-subtitle">
          Have a question, suggestion, or feedback? We’d love to hear from you!
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <label className="contact-label">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            className="contact-input"
          />

          <label className="contact-label">Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            className="contact-input"
          />

          <label className="contact-label">Message</label>
          <textarea
            name="message"
            placeholder="Type your message..."
            value={form.message}
            onChange={handleChange}
            className="contact-textarea"
          ></textarea>

          <button type="submit" className="contact-button">
            Send Message
          </button>
        </form>
      </div>

      {/* Info Card */}
      <div className="contact-info-card">
        <h3 className="info-title">📍 Get in Touch</h3>
        <p><strong>Email:</strong> support@bookzone.com</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Address:</strong> Lucknow, Uttar Pradesh, India</p>
      </div>
    </div>
  );
}
