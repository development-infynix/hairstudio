import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Gallery.css';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const images = [
    "/gallery-1.jpg",
    "/gallery-2.jpg",
    "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1521590832167-7bfcbaa6362d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1516975080661-46bce0a64936?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&q=80&w=800"
  ];

  const pageRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.masonry-item');
      items.forEach((item) => {
        gsap.fromTo(item,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            }
          }
        );
      });
      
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
    <div className="gallery page animate-fade-in" ref={pageRef}>
      <section className="page-header gallery-header">
        <div className="page-header-content">
          <h1>Gallery</h1>
          <p>BEAUTIFUL MOMENTS DURING OUR JOURNEY</p>
        </div>
      </section>

      <section className="section gallery-content">
        <div className="masonry-grid">
          {images.map((img, idx) => (
            <div className="masonry-item" key={idx}>
              <img src={img} alt={`Gallery item ${idx + 1}`} loading="lazy" />
              <div className="masonry-overlay">
                <span className="view-text">View</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Parallax Banner Section */}
      <section className="cta-parallax-section gallery-cta-banner" style={{ backgroundImage: "url('/salon-products.jpg')" }}>
        <div className="cta-parallax-content">
          <h2 style={{color: 'white'}}>Follow Our Journey</h2>
          <h3 style={{color: 'var(--color-accent)', marginBottom: '1.5rem'}}>Join us on Instagram</h3>
          <p style={{color: 'rgba(255,255,255,0.8)', marginBottom: '2rem'}}>
            See our latest transformations, behind-the-scenes moments, and exclusive offers.
          </p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
            <a href="https://www.instagram.com/hairstudio_deluxe/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">@hairstudio_deluxe</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
