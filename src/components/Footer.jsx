import React from 'react';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 88,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          
          {/* Company Brief */}
          <div className="footer-section footer-company">
            <a href="#home" className="footer-logo" onClick={(e) => handleLinkClick(e, 'home')}>
              <div className="logo-box">S</div>
              <div className="logo-text-wrapper">
                <span className="logo-title">SIDVIN <span className="logo-title-light">TECHNOLOGIES</span></span>
                <span className="logo-subtitle">INDUSTRIAL AUTOMATION</span>
              </div>
            </a>
            <p className="footer-description">
              Sidvin Technologies supplies premium industrial automation products from leading global manufacturers, offering end-to-end reliability for production facilities.
            </p>
            <div className="footer-social">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.8v8.37h2.8v-4.87c0-.25.05-.5.12-.68a1.14 1.14 0 0 1 1-.77c.76 0 1 .52 1 1.42v4.9h2.8M6.5 8.37a1.37 1.37 0 1 0-1.37-1.37A1.37 1.37 0 0 0 6.5 8.37m1.4 10.13V10.1h-2.8v8.4h2.8z"/>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88V14.89H7.83v-2.89h2.61V9.79c0-2.58 1.57-4 3.9-4a15.86 15.86 0 0 1 2.32.2v2.55h-1.3c-1.28 0-1.53.6-1.53 1.5v1.86h2.89l-.46 2.89H13.8v7a10 10 0 0 0 8.2-10z"/>
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links-list">
              <li><a href="#home" onClick={(e) => handleLinkClick(e, 'home')}>Home</a></li>
              <li><a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>About Us</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, 'products')}>Products</a></li>
              <li><a href="#brands" onClick={(e) => handleLinkClick(e, 'brands')}>Brands</a></li>
              <li><a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>Contact</a></li>
            </ul>
          </div>

          {/* Featured Brands */}
          <div className="footer-section">
            <h4>Featured Brands</h4>
            <ul className="footer-links-list">
              <li><a href="#products" onClick={(e) => handleLinkClick(e, 'products')}>Siemens</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, 'products')}>Advantech</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, 'products')}>Keyence</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, 'products')}>Cognex</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, 'products')}>ifm sensors</a></li>
              <li><a href="#products" onClick={(e) => handleLinkClick(e, 'products')}>SICK sensors</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="footer-contact-info">
              <p className="contact-item">
                <span className="contact-icon">📞</span>
                <a href="https://wa.me/919019346834" target="_blank" rel="noopener noreferrer" className="contact-text footer-contact-link">
                  +91 90193 46834
                </a>
              </p>
              <p className="contact-item">
                <span className="contact-icon">✉️</span>
                <a href="mailto:suhas@sidvintech.in" className="contact-text footer-contact-link">
                  suhas@sidvintech.in
                </a>
              </p>
              <p className="contact-item">
                <span className="contact-icon">📍</span>
                <span className="contact-text">31 sapthagirinilaya D group layout Srigandhakaval Bangalore 560091</span>
              </p>
              <p className="contact-item">
                <span className="contact-icon">📄</span>
                <span className="contact-text">GSTIN: 29AJWPR8589G3ZT</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} Sidvin Technologies. All rights reserved. 
          </p>
          <div className="footer-bottom-links">
            <span className="footer-bottom-link">Privacy Policy</span>
            <span className="footer-divider">|</span>
            <span className="footer-bottom-link">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
