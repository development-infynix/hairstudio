import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Navbar.css';
import layerLogo from '../assets/Layer.webp';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isTransparent, setIsTransparent] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const navbarRef = useRef();

  useGSAP(() => {
    if (location.pathname === '/') {
      const tl = gsap.timeline();
      tl.fromTo('.navbar-logo', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.2 })
        .fromTo('.nav-hamburger', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, "-=0.8")
        .fromTo('.navbar-right', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, "-=1");
    }
  }, { scope: navbarRef });

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      // Transparent until scrolled half a screen down
      if (currentScrollY > heroHeight / 2) {
        setIsTransparent(false);
      } else {
        setIsTransparent(true);
      }

      // Hide header on scroll down, show on scroll up (ONLY after passing the hero section)
      if (currentScrollY > lastScrollY && currentScrollY > heroHeight) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const isHomePage = location.pathname === '/';
  const navClass = `navbar ${!isTransparent ? 'scrolled' : 'transparent'} ${isVisible ? 'nav-visible' : 'nav-hidden'}`;

  return (
    <>
      <nav className={navClass} ref={navbarRef}>
        <div className="navbar-container">
          
          {/* Left: Hamburger Icon */}
          <div className="navbar-left">
            <button 
              className={`nav-hamburger ${menuOpen ? 'open' : ''}`} 
              onClick={toggleMenu}
              aria-label="Toggle navigation"
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>

          {/* Center: Logo */}
          <div className="navbar-center">
            <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
              <img 
                src={isTransparent ? layerLogo : "/logo.png"} 
                alt="Hair Studio De Luxe" 
                className={`logo-img ${isTransparent ? 'logo-light' : 'logo-dark'}`} 
              />
            </Link>
          </div>

          {/* Right: CTA Button */}
          <div className="navbar-right">
            <Link to="/contact" className="btn-header">
              BOOK APPOINTMENT
            </Link>
          </div>
          
        </div>
      </nav>

      {/* FULL-SCREEN OVERLAY MENU */}
      <div className={`nav-overlay ${menuOpen ? 'open' : ''}`}>
        <div className="nav-overlay-inner">
          <div className="overlay-links">
            <Link to="/" className="overlay-link stagger-1" onClick={() => setMenuOpen(false)}>
              <div className="link-left">
                <span className="overlay-link-num">01</span>
                <span className="overlay-link-text">Home</span>
              </div>
              <span className="overlay-link-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
            </Link>
            <Link to="/about" className="overlay-link stagger-2" onClick={() => setMenuOpen(false)}>
              <div className="link-left">
                <span className="overlay-link-num">02</span>
                <span className="overlay-link-text">About Us</span>
              </div>
              <span className="overlay-link-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
            </Link>
            <Link to="/services" className="overlay-link stagger-3" onClick={() => setMenuOpen(false)}>
              <div className="link-left">
                <span className="overlay-link-num">03</span>
                <span className="overlay-link-text">Services</span>
              </div>
              <span className="overlay-link-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
            </Link>
            <Link to="/gallery" className="overlay-link stagger-4" onClick={() => setMenuOpen(false)}>
              <div className="link-left">
                <span className="overlay-link-num">04</span>
                <span className="overlay-link-text">Gallery</span>
              </div>
              <span className="overlay-link-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
            </Link>
            <a href="/salons/" className="overlay-link stagger-5" onClick={() => setMenuOpen(false)}>
              <div className="link-left">
                <span className="overlay-link-num">05</span>
                <span className="overlay-link-text">Our Salons</span>
              </div>
              <span className="overlay-link-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
            </a>
            <Link to="/contact" className="overlay-link stagger-5" onClick={() => setMenuOpen(false)}>
              <div className="link-left">
                <span className="overlay-link-num">06</span>
                <span className="overlay-link-text">Contact Us</span>
              </div>
              <span className="overlay-link-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
            </Link>
          </div>

          <div className="overlay-footer stagger-6">
            <div className="overlay-socials">
              <a href="https://www.instagram.com/hairstudio_deluxe/?hl=en" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://www.youtube.com/@Hairstudiodeluxe" target="_blank" rel="noreferrer" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
