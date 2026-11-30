import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const times = [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
    "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
    "7:00 PM", "7:30 PM", "8:00 PM", "9:00 PM", "9:30 PM", "10:00 PM"
  ];

  const services = [
    "Haircut", "Hair Spa", "Keratin / Smoothening", "Dandruff Treatment",
    "Facial / Cleanup", "Bleach", "Waxing", "Manicure / Pedicure",
    "Threading", "Bridal Consultation", "Other"
  ];

  const pageRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Info Block Animation
      gsap.fromTo('.info-blocks .info-block',
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-container',
            start: 'top 80%',
          }
        }
      );

      // Form Wrapper Animation
      gsap.fromTo('.contact-form-wrapper',
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-container',
            start: 'top 80%',
          }
        }
      );
      
      // CTA Animation
      gsap.fromTo('.cta-parallax-content',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cta-parallax-section',
            start: 'top 70%',
          }
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="contact page animate-fade-in" ref={pageRef}>
      {/* Header Section */}
      <section className="page-header contact-header">
        <div className="page-header-content">
          <h1>Contact Us</h1>
          <p>GET IN TOUCH</p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section contact-section">
        <div className="contact-container">
          
          {/* Info Column */}
          <div className="contact-info">
            <span className="section-subtitle">What Are You Waiting For...</span>
            <h2>Make an appointment</h2>
            <p className="contact-lead">
              Ready for your next hair day? Let us know when you’d like to visit and we’ll reserve your spot!
            </p>
            
            <div className="info-blocks">
              <div className="info-block">
                <h4>Thrissur</h4>
                <p>Ambakkadon road, Keerankulangara,</p>
                <p>Thrissur, Kerala 680005</p>
              </div>
              <div className="info-block">
                <h4>Opening Hours</h4>
                <p>Sun-Sat: 10AM-8PM</p>
              </div>
              <div className="info-block">
                <h4>Contact</h4>
                <p>Phone: 085899 71111</p>
                <p>Email: hairstudiotcr@gmail.com</p>
              </div>
            </div>
          </div>
          
          {/* Form Column */}
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" placeholder="Name *" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Phone Number *" required />
              </div>
              <div className="form-group">
                <select required defaultValue="">
                  <option value="" disabled>Select Branch *</option>
                  <option value="Thrissur">Thrissur</option>
                  <option value="Edappal">Edappal</option>
                  <option value="Pattambi">Pattambi</option>
                  <option value="Kakkattil">Kakkattil</option>
                </select>
              </div>
              <div className="form-group">
                <select required defaultValue="">
                  <option value="" disabled>Choose Service *</option>
                  {services.map((service, idx) => (
                    <option key={idx} value={service}>{service}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group half-width">
                  <input type="date" placeholder="Date *" required />
                </div>
                <div className="form-group half-width">
                  <select required defaultValue="">
                    <option value="" disabled>Time *</option>
                    {times.map((time, idx) => (
                      <option key={idx} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <textarea placeholder="Notes (Optional)" rows="4"></textarea>
              </div>
              <button type="submit" className="btn btn-primary form-submit">Book Appointment</button>
            </form>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-parallax-section" style={{marginTop: '4rem'}}>
        <div className="cta-parallax-content">
          <h2 style={{color: 'white'}}>Ready for a new look?</h2>
          <h3 style={{color: 'var(--color-accent)', marginBottom: '1.5rem'}}>Book Your Appointment Today</h3>
          <p style={{color: 'rgba(255,255,255,0.8)', marginBottom: '2rem'}}>
            Transform your hair with expert stylists, premium care and a relaxing luxury environment, available at all our Kerala branches.
          </p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
            <Link to="/services" className="btn btn-primary">Our Services</Link>
            <Link to="/contact" className="btn" style={{color: 'white', borderColor: 'white'}}>Special Offers</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
