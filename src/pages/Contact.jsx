import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';
import { salons, email, whatsappUrl } from '../data/salons';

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

  // The salons take bookings on WhatsApp: open a chat with the chosen salon,
  // pre-filled with the booking details, instead of discarding the form.
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const salon = salons.find((s) => s.slug === data.get('branch')) || salons[0];
    const lines = [
      `Hi ${salon.name}, I would like to book an appointment.`,
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Service: ${data.get('service')}`,
      `Date: ${data.get('date')} at ${data.get('time')}`,
    ];
    if (data.get('notes')) lines.push(`Notes: ${data.get('notes')}`);
    window.trackLead?.('booking', salon.slug);
    window.open(whatsappUrl(salon, lines.join('\n')), '_blank', 'noopener');
  };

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
              {salons.map((salon) => (
                <div className="info-block" key={salon.slug} data-salon={salon.slug}>
                  <h4><a href={`/${salon.slug}/`}>{salon.town}</a></h4>
                  <p>{salon.street}, {salon.locality}, Kerala {salon.postalCode}</p>
                  <p>{salon.hours}</p>
                  <p><a href={`tel:${salon.phone}`}>{salon.phoneDisplay}</a></p>
                </div>
              ))}
              <div className="info-block">
                <h4>Email</h4>
                <p><a href={`mailto:${email}`}>{email}</a></p>
              </div>
            </div>
          </div>
          
          {/* Form Column */}
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" name="name" placeholder="Name *" aria-label="Name" required />
              </div>
              <div className="form-group">
                <input type="tel" name="phone" placeholder="Phone Number *" aria-label="Phone number" required />
              </div>
              <div className="form-group">
                <select name="branch" aria-label="Branch" required defaultValue="">
                  <option value="" disabled>Select Branch *</option>
                  {salons.map((salon) => (
                    <option key={salon.slug} value={salon.slug}>{salon.town}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <select name="service" aria-label="Service" required defaultValue="">
                  <option value="" disabled>Choose Service *</option>
                  {services.map((service, idx) => (
                    <option key={idx} value={service}>{service}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group half-width">
                  <input type="date" name="date" aria-label="Date" required />
                </div>
                <div className="form-group half-width">
                  <select name="time" aria-label="Time" required defaultValue="">
                    <option value="" disabled>Time *</option>
                    {times.map((time, idx) => (
                      <option key={idx} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <textarea name="notes" placeholder="Notes (Optional)" aria-label="Notes" rows="4"></textarea>
              </div>
              <button type="submit" className="btn btn-primary form-submit">Book on WhatsApp</button>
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
            <a href="/salons/" className="btn" style={{color: 'white', borderColor: 'white'}}>Find a Salon</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
