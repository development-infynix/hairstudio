import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Home.css';
import videoPoster from '../assets/video-poster.jpg';
import heroVideo from '../assets/video.MP4';
import ladyImg from '../assets/lady.webp';
import aboutImg from '../assets/about-salon.jpg';
import service1 from '../assets/service-1.jpg';
import service2 from '../assets/service-2.jpg';
import service3 from '../assets/service-3.jpg';
import service4 from '../assets/service-4.jpg';
import { salons } from '../data/salons';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const container = useRef();
  const videoRef = useRef();
  const servicesGridRef = useRef();
  const testimonialsGridRef = useRef();

  useEffect(() => {
    const grid = servicesGridRef.current;
    if (!grid) return;
    
    let interval;
    const startScroll = () => {
      interval = setInterval(() => {
        if (window.innerWidth <= 768) {
          if (grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 10) {
            grid.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            grid.scrollBy({ left: grid.clientWidth * 0.85, behavior: 'smooth' });
          }
        }
      }, 3000);
    };
    
    startScroll();
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const grid = testimonialsGridRef.current;
    if (!grid) return;
    
    let interval;
    const startScroll = () => {
      interval = setInterval(() => {
        if (window.innerWidth <= 768) {
          if (grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 10) {
            grid.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            grid.scrollBy({ left: grid.clientWidth, behavior: 'smooth' });
          }
        }
      }, 4000);
    };
    
    startScroll();
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Dynamically load the Elfsight Instagram widget script
    const script = document.createElement('script');
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);



  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Cinematic background reveal: start blurred and slightly zoomed in
    gsap.set('.hero-video-bg', { scale: 1.05, filter: 'blur(10px)' });
    tl.to('.hero-video-bg', { scale: 1, filter: 'blur(0px)', duration: 2, ease: 'power2.out' });

    // Dramatic bouncy stagger for all content elements
    // Using fromTo ensures it overrides any existing CSS opacity conflicts
    tl.fromTo('.hero-content > *', 
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'back.out(1.5)' },
      "-=1.2"
    );

    // Slide and fade in social icons from the right
    tl.fromTo('.side-socials-bottom a', 
      { x: 30, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' },
      "-=1"
    );

    // --- SCROLL ANIMATIONS ---
    
    // About Section (Story)
    gsap.fromTo('.about-left > *', 
      { y: 60, opacity: 0, filter: 'blur(10px)' },
      {
        scrollTrigger: { trigger: '.about-split', start: 'top 75%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, stagger: 0.15, ease: 'back.out(1.2)'
      }
    );

    gsap.fromTo('.about-right', 
      { x: 100, opacity: 0, rotationY: -15, transformPerspective: 800 },
      {
        scrollTrigger: { trigger: '.about-split', start: 'top 75%', toggleActions: 'play none none reverse' },
        x: 0, opacity: 1, rotationY: 0, duration: 1.5, ease: 'power3.out'
      }
    );

    // Appointment Banner
    gsap.fromTo('.appointment-banner > div', 
      { y: 50, opacity: 0, scale: 0.9 },
      {
        scrollTrigger: { trigger: '.appointment-banner', start: 'top 80%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, scale: 1, duration: 1.2, stagger: 0.2, ease: 'power3.out'
      }
    );

    // Services Showcase (Smooth Zoom Entrance)
    gsap.fromTo('.luxury-service-card', 
      { scale: 0.9, opacity: 0, y: 50 },
      {
        scrollTrigger: { trigger: '.services-showcase', start: 'top 85%', toggleActions: 'play none none none' },
        scale: 1, opacity: 1, y: 0, duration: 1.2, stagger: 0.15, ease: 'back.out(1.2)'
      }
    );

    gsap.fromTo('.lady-image', 
      { y: 100, opacity: 0 },
      {
        scrollTrigger: { trigger: '.services-main-content', start: 'top 75%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, duration: 1.2, ease: 'power3.out'
      }
    );

    gsap.fromTo('.services-text-box > *', 
      { y: 40, opacity: 0, filter: 'blur(5px)' },
      {
        scrollTrigger: { trigger: '.services-main-content', start: 'top 75%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, filter: 'blur(0px)', duration: 1, stagger: 0.15, ease: 'power3.out'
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

    // Features Bar
    gsap.fromTo('.feature-item', 
      { scale: 0, opacity: 0, rotation: 15 },
      {
        scrollTrigger: { trigger: '.features-bar', start: 'top 90%', toggleActions: 'play none none reverse' },
        scale: 1, opacity: 1, rotation: 0, duration: 0.8, stagger: 0.1, ease: 'back.out(2)'
      }
    );

  }, { scope: container });

  return (
    <div className="home" ref={container}>
      
      {/* Hero Section (Video Background) */}
      <section className="hero-cover">
        <video 
          ref={videoRef}
          className="hero-video-bg"
          src={heroVideo}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          poster={videoPoster}
          aria-hidden="true"
        ></video>
        <div className="hero-overlay"></div>
        <div className="hero-content-wrapper">
          <div className="hero-content">
            <span className="subtitle" style={{ color: 'rgba(255,255,255,0.8)', letterSpacing: '4px', marginBottom: '0.5rem' }}>WELCOME TO</span>
            <h2 className="cursive-text" style={{ textTransform: 'capitalize' }}>Hair studio de luxe</h2>
            <h1>Where Beauty Feels Effortless</h1>
            <hr className="hero-divider" />
            <p className="hero-desc">
              Premium unisex hair &amp; beauty salons in Thrissur, Edappal, Pattambi, Perumpilavu and Kakkattil
            </p>
            <Link to="/contact" className="btn btn-outline-gold">
              BOOK APPOINTMENT <span>→</span>
            </Link>
          </div>
        </div>
        
        {/* Side Nav Socials */}
        <div className="side-socials-bottom">
          <a href="https://www.instagram.com/hairstudio_deluxe/?hl=en" target="_blank" rel="noreferrer" title="Instagram">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm3.98-10.169a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
            </svg>
          </a>
        </div>
      </section>

      {/* About / Story Section (Beige Split Layout) */}
      <section className="about-split bg-light">
        <div className="about-left">
          <div className="about-watermark cursive-text">Story</div>
          <div className="about-content">
            <span className="subtitle">OUR STORY</span>
            <h2>Genuine, High-Quality Salon Care</h2>
            <p>
              Since 2018, we’ve focused on one thing providing genuine, high-quality salon care that feels personal, comfortable and refined. We combine expert hands with premium products to ensure safe, beautiful and lasting results.
            </p>
            <Link to="/about" className="btn">
              MORE ABOUT US <span>→</span>
            </Link>
          </div>
        </div>
        <div className="about-right" style={{backgroundImage: `url(${aboutImg})`}}>
        </div>
      </section>

      {/* Salon finder: links every branch page (local SEO internal links) */}
      <section className="salon-finder">
        <div className="salon-finder-head">
          <span className="subtitle" style={{color: 'var(--color-accent)'}}>OUR SALONS</span>
          <h2>Find Your Nearest Salon</h2>
        </div>
        <div className="salon-finder-grid">
          {salons.map((salon) => (
            <a key={salon.slug} href={`/${salon.slug}/`} className="salon-finder-card">
              <h3>{salon.town}</h3>
              <p>{salon.street}, {salon.locality}</p>
              <p>{salon.hours}</p>
              <span className="salon-finder-rating">★ {salon.rating} · {salon.reviews} Google reviews</span>
              <span className="salon-finder-link">View salon →</span>
            </a>
          ))}
        </div>
      </section>

      {/* Services Section (New Design) */}
      <section className="services-showcase">
        {/* Top Circles */}
        <div className="services-circles-row">
          <div className="services-luxury-grid" ref={servicesGridRef}>
            {/* Card 1: Hair Cuts */}
            <div className="luxury-service-card" style={{backgroundImage: `url(${service1})`}}>
              <div className="luxury-card-overlay"></div>
              <div className="luxury-card-content">
                <span className="cursive-text">Expert</span>
                <h3>Precision Cuts</h3>
                <p>Tailored styling to enhance your natural features.</p>
                <div className="card-arrow">→</div>
              </div>
            </div>

            {/* Card 2: Hair Colouring */}
            <div className="luxury-service-card" style={{backgroundImage: `url(${service2})`}}>
              <div className="luxury-card-overlay"></div>
              <div className="luxury-card-content">
                <span className="cursive-text">Vibrant</span>
                <h3>Hair Colouring</h3>
                <p>Rich, long-lasting colors and premium highlights.</p>
                <div className="card-arrow">→</div>
              </div>
            </div>

            {/* Card 3: Keratin & Smoothening */}
            <div className="luxury-service-card" style={{backgroundImage: `url(${service3})`}}>
              <div className="luxury-card-overlay"></div>
              <div className="luxury-card-content">
                <span className="cursive-text">Smooth</span>
                <h3>Keratin & Smoothening</h3>
                <p>Advanced treatments for flawlessly silky, frizz-free hair.</p>
                <div className="card-arrow">→</div>
              </div>
            </div>

            {/* Card 4: Advanced Care */}
            <div className="luxury-service-card" style={{backgroundImage: `url(${service4})`}}>
              <div className="luxury-card-overlay"></div>
              <div className="luxury-card-content">
                <span className="cursive-text">Deep</span>
                <h3>Advanced Care</h3>
                <p>Nourishing deep conditioning and restorative scalp therapy.</p>
                <div className="card-arrow">→</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Content Area */}
        <div className="services-main-content">
          <div className="lady-container">
            <img src={ladyImg} alt="Woman with glossy, freshly styled long hair" className="lady-image" />
          </div>
          
          <div className="services-text-box">
            <span className="subtitle" style={{color: 'var(--color-accent)'}}>WHAT WE OFFER</span>
            <h2>Tailored For<br/>Your Needs</h2>
            <p style={{textTransform: 'none', letterSpacing: '0px', maxWidth: '400px', fontSize: '0.95rem', marginTop: '1.5rem'}}>
              From everyday grooming to advanced hair and skin treatments customized specifically for your unique style. Our expert stylists combine premium products with industry-leading techniques to ensure you always look and feel your absolute best.
            </p>
            <Link to="/services" className="btn btn-dark-reserve">MORE SERVICES</Link>
          </div>
        </div>

        {/* SVG Curve joining to next section */}
        <div className="services-curve-bottom">
          <svg viewBox="0 0 1440 250" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path fill="var(--color-bg-dark)" d="M0,250 L1440,250 L1440,0 C1100,250 800,250 0,150 Z"></path>
          </svg>
        </div>
      </section>

      {/* Testimonials Section (Dark) */}
      <section className="testimonials-split">
        <div className="testimonials-header text-center">
          <span className="subtitle" style={{color: 'var(--color-accent)'}}>OUR HAPPY CLIENTS!</span>
          <h2>What They Say</h2>
        </div>
        <div className="testimonials-container" ref={testimonialsGridRef}>
          <div className="testimonial-card">
            <p className="testimonial-text">
              "I had a great experience at this salon. Meer and Navas provided excellent service – attentive, professional, and ensured I was comfortable throughout. The salon was clean and had a pleasant ambiance. Overall, a satisfying and refreshing experience. Highly recommend!"
            </p>
            <div className="testimonial-author">
              <h4>Aryadevi PR</h4>
              <span>Edappal</span>
              <div className="rating">
                ★★★★★ <span>Rated 5 out of 5</span>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-text">
              "I got the Shine Bond treatment from Hair studio, and stylist Arif was incredibly helpful throughout the process, offering great guidance. I’m really pleased with the results—my hair looks healthier and more vibrant. Big thanks for the excellent service!"
            </p>
            <div className="testimonial-author">
              <h4>Chinju Boban</h4>
              <span>Thrissur</span>
              <div className="rating">
                ★★★★★ <span>Rated 5 out of 5</span>
              </div>
            </div>
          </div>
        </div>
      </section>

     
      {/* Instagram Pre-Footer */}
      <section className="instagram-feed-section">
        <div className="instagram-header">
          <span className="subtitle" style={{color: 'var(--color-accent)'}}>FOLLOW US</span>
          <a href="https://www.instagram.com/hairstudio_deluxe/?hl=en" target="_blank" rel="noreferrer" className="insta-link">
            <h2>@hairstudio_deluxe</h2>
          </a>
        </div>
        <div className="instagram-feed-container">
          {/* Elfsight Instagram Widget */}
          <div className="elfsight-app-ce3d6e3a-ce3c-4633-98bd-f99682581dcb" data-elfsight-app-lazy="true"></div>
        </div>
      </section>

       {/* Features Bar */}
      <section className="features-bar">
        <div className="feature-item">
          <span className="feature-icon">♛</span>
          <div className="feature-text">
            <strong>PREMIUM</strong>
            <span>PRODUCTS</span>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">✧</span>
          <div className="feature-text">
            <strong>EXPERT</strong>
            <span>STYLISTS</span>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">♆</span>
          <div className="feature-text">
            <strong>NATURAL</strong>
            <span>CARE</span>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">◷</span>
          <div className="feature-text">
            <strong>ON TIME</strong>
            <span>SERVICE</span>
          </div>
        </div>
        <div className="feature-item feature-logo-wrap">
          <span className="cursive-text" style={{fontSize: '2rem'}}>Luxe</span>
          <span style={{fontSize: '0.7rem', letterSpacing: '2px', display: 'block', marginTop: '-5px'}}>SALON</span>
        </div>
      </section>

      {/* Appointment CTA Banner (Dark Split Layout) */}
      <section className="appointment-banner">
        <div className="appointment-left">
          <span className="subtitle">READY FOR A CHANGE?</span>
          <h2>Book Your <br/><span className="cursive-text">Appointment</span></h2>
        </div>
        <div className="appointment-right">
          <p>Want to make booking or have a question? Call us or simply book an appointment</p>
          <Link to="/contact" className="btn btn-primary">
            CLICK HERE <span>→</span>
          </Link>
        </div>
      </section>


    </div>
  );
};

export default Home;
