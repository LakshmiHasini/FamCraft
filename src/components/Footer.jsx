import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">FamCraft</Link>
          <p className="footer-tagline">Turn your passion into livelihood. Curating the finest handcrafted works from independent creators.</p>
        </div>
        
        <div className="footer-links-group">
          <h4 className="footer-title">Explore</h4>
          <Link to="/shop">Buy Products</Link>
          <Link to="/work-with-us">Work With Us</Link>
          <Link to="#">Creators Journal</Link>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Legal</h4>
          <Link to="#">Terms of Service</Link>
          <Link to="#">Privacy Policy</Link>
          <Link to="#">Return Policy</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} FamCraft. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
