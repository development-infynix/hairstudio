import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const pageRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Menu Items - animate individually as they scroll into view
      const menuCards = gsap.utils.toArray('.menu-image-card');
      menuCards.forEach((card) => {
        gsap.fromTo(card,
          { y: 70, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            }
          }
        );
      });

      // Salon Features
      gsap.fromTo('.salon-image-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.salon-image-grid',
            start: 'top 80%',
          }
        }
      );
      
      // CTA Section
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
    <div className="services page animate-fade-in" ref={pageRef}>
      {/* Header Section */}
      <section className="page-header services-header">
        <div className="page-header-content">
          <h1>Our Services</h1>
          <p className="subtitle">TRANSFORMING EVERY STRAND INTO PERFECTION</p>
          <p className="salon-type">Premium Ladies Only & Unisex Salon</p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section services-intro-section">
        <div className="services-intro text-center mb-lg">
          <p className="lead-text">
            Your hair, your style, our expertise. At Hair Studio Deluxe, we make every visit feel like a mini makeover, luxurious, relaxing and all about you.
          </p>
        </div>
      </section>
      
      {/* Menu Section */}
      <section className="section menu-section">
        <div className="menu-container">
          <div className="menu-header text-center mb-lg">
            <span className="section-subtitle">Have a Look at Our</span>
            <h2>Menu</h2>
            <p style={{color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto'}}>
              You deserve thoughtful, gentle care, so we’ve created a space where your hair, skin, nails and waxing needs are handled with expertise and comfort.
            </p>
          </div>

          <div className="services-menu-list">
            <div className="menu-image-card">
              <div className="menu-image">
                <img src="/services-hair.jpg" alt="Hair Care" />
              </div>
              <div className="menu-content-wrap">
                <div className="menu-number">01.</div>
                <h3>HAIR CARE <span>, Starting From 200/-</span></h3>
                <p>Revive, nourish, and strengthen your hair with our customised hair care rituals. From deep hydration to advanced scalp therapies, each treatment is designed to restore shine, smoothness, and overall hair health. Perfect for anyone looking to repair damage, control frizz, or simply maintain beautiful, healthy Hair</p>
                <Link to="/hair-care-menu" className="menu-link">View Menu <span className="arrow">→</span></Link>
              </div>
            </div>

            <div className="menu-image-card reverse">
              <div className="menu-image">
                <img src="/services-skin.jpg" alt="Skin Care" />
              </div>
              <div className="menu-content-wrap">
                <div className="menu-number">02.</div>
                <h3>SKIN CARE <span>, Starting From 300/-</span></h3>
                <p>Advanced skin care treatments curated to cleanse, rejuvenate, and restore your skin’s natural glow. Our solutions target specific skin concerns with gentle, professional-grade techniques.</p>
                <Link to="/skin-care-menu" className="menu-link">View Menu <span className="arrow">→</span></Link>
              </div>
            </div>

            <div className="menu-image-card">
              <div className="menu-image">
                <img src="/services-nails.jpg" alt="Hand & Foot Care" />
              </div>
              <div className="menu-content-wrap">
                <div className="menu-number">03.</div>
                <h3>HAND & FOOT CARE <span>, Starting From 600/-</span></h3>
                <p>Refresh and pamper your hands and feet with our cleansing, exfoliating, and nourishing treatments. Enjoy improved softness, relaxation, and long-lasting hygiene with expert grooming</p>
                <Link to="/hand-and-foot-care-menu" className="menu-link">View Menu <span className="arrow">→</span></Link>
              </div>
            </div>

            <div className="menu-image-card reverse">
              <div className="menu-image">
                <img src="/services-waxing.jpg" alt="Waxing" />
              </div>
              <div className="menu-content-wrap">
                <div className="menu-number">04.</div>
                <h3>WAXING <span>, Starting From 350/-</span></h3>
                <p>Achieve long-lasting smoothness with our professional waxing services. Designed for comfort and precision, our techniques ensure clean results and softer regrowth</p>
                <Link to="/wax-menu" className="menu-link">View Menu <span className="arrow">→</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Salon Section */}
      <section className="section salon-section" style={{background: 'var(--color-surface)'}}>
        <div className="salon-container">
          <div className="salon-header text-center mb-lg">
            <span className="section-subtitle">Have a Look at Our</span>
            <h2>Salon</h2>
            <p style={{color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto'}}>
              Where every visit is a pampering experience and every hair gets the attention it deserves
            </p>
          </div>

          <div className="salon-image-grid">
            <div className="salon-image-card">
              <div className="card-bg" style={{backgroundImage: "url('/salon-stations.jpg')"}}></div>
              <div className="card-overlay"></div>
              <div className="card-content">
                <h4>Luxury Styling Stations</h4>
                <p>Comfortable chairs and professional tools for every haircut and style</p>
              </div>
            </div>
            <div className="salon-image-card">
              <div className="card-bg" style={{backgroundImage: "url('/salon-products.jpg')"}}></div>
              <div className="card-overlay"></div>
              <div className="card-content">
                <h4>Premium Products</h4>
                <p>We use trusted products to keep your hair healthy, shiny, and strong</p>
              </div>
            </div>
            <div className="salon-image-card">
              <div className="card-bg" style={{backgroundImage: "url('/salon-ambiance.jpg')"}}></div>
              <div className="card-overlay"></div>
              <div className="card-content">
                <h4>Relaxing Ambiance</h4>
                <p>Soft lighting, clean interiors, and a vibe that makes every visit enjoyable</p>
              </div>
            </div>
            <div className="salon-image-card">
              <div className="card-bg" style={{backgroundImage: "url('/salon-treatments.jpg')"}}></div>
              <div className="card-overlay"></div>
              <div className="card-content">
                <h4>Expert Treatments</h4>
                <p>From nourishment to repair, we care for your hair with treatments tailored to you</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-parallax-section">
        <div className="cta-parallax-content">
          <h2 style={{color: 'white'}}>Ready for a new look?</h2>
          <h3 style={{color: 'var(--color-accent)', marginBottom: '1.5rem'}}>Book Your Appointment Today</h3>
          <p style={{color: 'rgba(255,255,255,0.8)', marginBottom: '2rem'}}>
            Transform your hair with expert stylists, premium care and a relaxing luxury environment, available at all our Kerala branches.
          </p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
            <Link to="/contact" className="btn btn-primary">Make an appointment</Link>
            <Link to="/contact" className="btn" style={{color: 'white', borderColor: 'white'}}>Special Offers</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
