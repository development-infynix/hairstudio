import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import layerLogo from '../assets/Layer.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Column 1: About & Socials */}
        <div className="footer-col">
          <Link to="/" className="footer-logo-link">
            <img src={layerLogo} alt="Hair Studio De Luxe" className="logo-img-footer" />
          </Link>
          <p className="footer-desc" style={{marginTop: '1rem'}}>
            Hair Studio De Luxe is a premium salon chain offering professional hair & beauty services across Kerala. Quality-driven, client-focused and trend-aware.
          </p>
          <div className="social-links">
            <a href="https://www.instagram.com/hairstudio_deluxe/?hl=en" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://hairstudiodeluxe.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://www.youtube.com/@Hairstudiodeluxe" target="_blank" rel="noreferrer" aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.1 8.4 2 10.2 2 12s.1 3.6.5 4.9a4 4 0 0 0 2.8 2.8c1.3.4 4.5.5 6.7.5s5.4-.1 6.7-.5a4 4 0 0 0 2.8-2.8c.4-1.3.5-3.1.5-4.9s-.1-3.6-.5-4.9a4 4 0 0 0-2.8-2.8C17.4 4 14.2 3.9 12 3.9s-5.4.1-6.7.5a4 4 0 0 0-2.8 2.8Z"/><path d="m10 15 5-3-5-3z"/></svg>
            </a>
          </div>
        </div>

        {/* Column 2: Popular Services */}
        <div className="footer-col">
          <h4>Popular Services</h4>
          <ul>
            <li><Link to="/services">Haircut & Styling</Link></li>
            <li><Link to="/services">Hair Spa & Treatment</Link></li>
            <li><Link to="/services">Hair Coloring & Highlights</Link></li>
            <li><Link to="/services">Scalp & Dandruff Care</Link></li>
            <li><Link to="/services">Facials</Link></li>
          </ul>
        </div>

        {/* Column 3: Useful Links */}
        <div className="footer-col">
          <h4>Useful Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <p>Thrissur, Edappal, Pattambi, Kakkattil</p>
          <p style={{marginTop: '1rem'}}>hairstudiotcr@gmail.com</p>
          <div className="footer-phones" style={{marginTop: '1rem'}}>
            <p>+91 85899 71111</p>
            <p>+91 90720 33320</p>
            <p>+91 99466 00955</p>
            <p>+91 99466 05600</p>
          </div>
        </div>
        
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Hair Studio De Luxe. All Rights Reserved.</p>
        <div className="footer-legal">
          <Link to="/">Terms & Conditions</Link> | <Link to="/">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
