import React from 'react';
import './Hero.css';

export function Hero() {
  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 88;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-tagline">YOUR TRUSTED INDUSTRIAL AUTOMATION PARTNER</span>
          <h1 className="hero-title">
            Engineering the <br />
            future of the <span className="highlight">plant floor.</span>
          </h1>
          <p className="hero-subtitle">
            Sidvin Technologies supplies premium industrial automation products from 25+ leading global manufacturers — sensors, robotics, control systems and safety solutions built for reliability.
          </p>
          <div className="hero-buttons">
            <a 
              href="#contact" 
              className="hero-btn-primary"
              onClick={(e) => handleScrollToSection(e, 'contact')}
            >
              Contact Us 
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="btn-arrow">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a 
              href="#products" 
              className="hero-btn-secondary"
              onClick={(e) => handleScrollToSection(e, 'products')}
            >
              Browse Products 
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="btn-arrow-diagonal">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
