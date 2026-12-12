import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';
import service2Img from '../assets/service-2.jpg';
import heroImg from '../assets/hero.webp';
import service1Img from '../assets/service-1.jpg';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const container = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Header entrance animation
    gsap.set('.hero-cover', { scale: 1.05, filter: 'blur(10px)' });
    tl.to('.hero-cover', { scale: 1, filter: 'blur(0px)', duration: 2, ease: 'power2.out' });

    tl.fromTo('.hero-content > *', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'back.out(1.5)' },
      "-=1.2"
    );

    // Split Sections (Story & Vision)
    gsap.utils.toArray('.about-split').forEach((split, i) => {
      gsap.from(split.querySelectorAll('.about-left > *'), {
        scrollTrigger: { trigger: split, start: 'top 75%', toggleActions: 'play none none reverse' },
        y: 60, opacity: 0, filter: 'blur(10px)', duration: 1.2, stagger: 0.15, ease: 'back.out(1.2)'
      });

      gsap.from(split.querySelector('.about-right'), {
        scrollTrigger: { trigger: split, start: 'top 75%', toggleActions: 'play none none reverse' },
        x: i % 2 === 0 ? 100 : -100, opacity: 0, rotationY: i % 2 === 0 ? -15 : 15, transformPerspective: 800, duration: 1.5, ease: 'power3.out'
      });
    });

    // Features Section: Bouncy scale pop-in for the grid cards
    gsap.fromTo('.feature-card', 
      { scale: 0.5, y: 40, opacity: 0 },
      {
        scrollTrigger: { trigger: '.about-features', start: 'top 80%', toggleActions: 'play none none reverse' },
        scale: 1, y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'back.out(1.7)'
      }
    );

    // Testimonials Section
    gsap.fromTo('.testimonials-header > *', 
      { y: 40, opacity: 0, filter: 'blur(5px)' },
      {
        scrollTrigger: { trigger: '.testimonials-split', start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, filter: 'blur(0px)', duration: 1, stagger: 0.1, ease: 'power3.out'
      }
    );
    
    gsap.fromTo('.testimonial-card', 
      { y: 80, opacity: 0, scale: 0.95 },
      {
        scrollTrigger: { trigger: '.testimonials-split', start: 'top 80%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, scale: 1, duration: 1.2, stagger: 0.2, ease: 'back.out(1.2)'
      }
    );

    // CTA Section
    gsap.fromTo('.appointment-banner > div', 
      { y: 50, opacity: 0, scale: 0.9 },
      {
        scrollTrigger: { trigger: '.appointment-banner', start: 'top 80%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, scale: 1, duration: 1.2, stagger: 0.2, ease: 'power3.out'
      }
    );
  }, { scope: container });

  return (
    <div className="about page" ref={container}>
      {/* Header Section */}
      <section className="hero-cover" style={{backgroundImage: `url(${heroImg})`, minHeight: '60vh'}}>
        <div className="hero-overlay"></div>
        <div className="hero-content-wrapper text-center">
          <div className="hero-content" style={{margin: '0 auto'}}>
            <span className="subtitle" style={{ color: 'rgba(255,255,255,0.8)', letterSpacing: '4px', marginBottom: '0.5rem' }}>DISCOVER</span>
            <h1 className="cursive-text" style={{textTransform: 'capitalize'}}>Our Story</h1>
            <p className="hero-desc" style={{maxWidth: '600px', margin: '0 auto'}}>
              Genuine, High-Quality Salon Care tailored just for you.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section (Light Split) */}
      <section className="about-split bg-light">
        <div className="about-left">
          <div className="about-watermark cursive-text">Origin</div>
          <div className="about-content">
            <span className="subtitle">ATMOSOTWELL CARE</span>
            <h2>Our Journey</h2>
            <p>
              ATMOSOTWELL CARE BEAUTY SERVICES LLP, now operating as <strong>Hair Studio De Luxe</strong>, began its journey in 2018 with a simple dream: to deliver world-class quality services with genuine care in Thrissur.
            </p>
            <p>
              Over the years, our relentless commitment to excellence and trust from our clients helped us emerge one of the top beauty and wellness companies in the region of Kerala, operating multiple distinctive branches.
            </p>
            <p>
              Currently, we have branches in Thrissur, Edappal, Pattambi, and K Mall Kakkatil, and we look forward to opening yet another branch shortly at Perumpilavu.
            </p>
          </div>
        </div>
        <div className="about-right" style={{backgroundImage: `url(${service1Img})`}}>
        </div>
      </section>

      {/* Vision & Quality Section (Dark Split) */}
      <section className="about-split about-split-reverse" style={{backgroundColor: 'var(--color-bg-dark)'}}>
        <div className="about-left">
          <div className="about-watermark cursive-text" style={{right: '2rem', left: 'auto', textAlign: 'right', color: 'rgba(255,255,255,0.03)'}}>Vision</div>
          <div className="about-content">
            <span className="subtitle" style={{color: 'var(--color-accent)'}}>HAIR STUDIO DE LUXE</span>
            <h2 style={{color: 'white'}}>Where quality meets comfort</h2>
            <p style={{color: 'rgba(255,255,255,0.7)'}}>
              Our salon is founded on one simple belief- quality should never be compromised. We wanted to create a place where people come in and get truly cared for, skilled hands, and products they can trust.
            </p>
            <p style={{color: 'rgba(255,255,255,0.7)'}}>
              Our collaboration with Kanpeki and L’Oréal reflects our commitment to safe, result-driven hair and skin care that respects your individuality and enhances your natural beauty.
            </p>
            <p style={{color: 'rgba(255,255,255,0.7)'}}>
              A brand where quality is maintained with consistency and quality standards are unchanged regardless of which outlet of ours guests walk into.
            </p>
          </div>
        </div>
        <div className="about-right" style={{backgroundImage: `url(${service2Img})`}}>
        </div>
      </section>

      {/* Features Section */}
      <section className="section about-features">
        <div className="about-container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">01</div>
              <h3>Quality First</h3>
              <p>We choose products and techniques that protect hair and skin health.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">02</div>
              <h3>Expert Hands</h3>
              <p>Every service is handled by trained and experienced professionals.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">03</div>
              <h3>Safe & Premium Products</h3>
              <p>Powered by Kanpeki and L’Oréal - trusted for global care standards.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">04</div>
              <h3>Comfort & Care</h3>
              <p>A calm, welcoming environment where your time truly matters.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Associations & Testimonial Section */}
      <section className="testimonials-split">
        <div className="testimonials-header text-center">
          <span className="subtitle" style={{color: 'var(--color-accent)'}}>Brand Associations</span>
          <h2>Powered by Professional Care Standards</h2>
        </div>
        <div className="testimonials-container" style={{gridTemplateColumns: '1fr', maxWidth: '800px'}}>
          <div className="testimonial-card">
            <p className="testimonial-text" style={{fontSize: '1.2rem', textAlign: 'center'}}>
              "I did the Cysteine Complex Hair Treatment from Hair Studio, Thrissur, and I’m absolutely impressed with the results! My hair feels smooth, shiny, and frizz-free. Special thanks to Arif for his professional expertise and attention to detail throughout the process. Highly recommend Hair Studio for anyone looking for quality hair treatments with expert care!"
            </p>
            <div className="testimonial-author" style={{textAlign: 'center'}}>
              <h4>Dr Soumia Engoor Pradeep</h4>
              <span>Thrissur</span>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA Banner (Dark Split Layout) */}
      <section className="appointment-banner">
        <div className="appointment-left">
          <span className="subtitle">READY FOR A NEW LOOK?</span>
          <h2>Book Your <br/><span className="cursive-text">Appointment</span></h2>
        </div>
        <div className="appointment-right">
          <p>Transform your hair with expert stylists, premium care and a relaxing luxury environment.</p>
          <Link to="/contact" className="btn btn-primary">
            CLICK HERE <span>→</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
