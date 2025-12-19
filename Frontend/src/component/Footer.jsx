import React, { useState } from "react";
import "./Footer.css";
import logo from "../assets/logo.png";
const Footer = () => {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    alert(`Subscribed with ${email} — thank you!`);
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <div className="footer-top container">
        <div className="footer-about text-center">
          <img src={logo} alt="BookScape Logo" className="footer-logo" />
          <p className="description mt-3">
            Knowledge grows when shared; a library <br />
            is where ideas meet minds to spark innovation <br />
            and understanding.
          </p>
        </div>
        <div className="footer-links">
          <div className="link-col">
            <h4>Explore</h4>
            <ul>
              <li>
                <a href="/books">All Books</a>
              </li>
              <li>
                <a href="/categories">Categories</a>
              </li>
              <li>
                <a href="/bestsellers">Bestsellers</a>
              </li>
              <li>
                <a href="/new">New Releases</a>
              </li>
            </ul>
          </div>
          <div className="link-col">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="/about">About Us</a>
              </li>
              <li>
                <a href="/careers">Careers</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
              <li>
                <a href="/blog">Blog</a>
              </li>
            </ul>
          </div>
          <div className="newsletter">
            <h4>Newsletter</h4>
            <p>Subscribe for deals, new arrivals and reading tips.</p>
            <form onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
      <div className="footer-bottom text-center mt-4">
        <p>© {year} BookScape. All rights reserved By Montu Raja.</p>
      </div>
    </footer>
  );
};
export default Footer;
