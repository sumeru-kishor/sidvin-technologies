import React, { useState, useEffect } from 'react';
import './Header.css';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Determine active section on scroll
      const sections = ['home', 'about', 'products', 'brands', 'contact'];
      const scrollPosition = window.scrollY + 120; // Offset for header

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 88; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#home" className="header-logo" onClick={(e) => handleLinkClick(e, 'home')}>
          <div className="logo-box">S</div>
          <div className="logo-text-wrapper">
            <span className="logo-title">SIDVIN <span className="logo-title-light">TECHNOLOGIES</span></span>
            <span className="logo-subtitle">INDUSTRIAL AUTOMATION</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {['home', 'about', 'products', 'brands', 'contact'].map((item) => (
              <li key={item} className="nav-item">
                <a 
                  href={`#${item}`} 
                  className={`nav-link ${activeSection === item ? 'active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ')}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a 
            href="#contact" 
            className="btn-quote"
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            Get a Quote 
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="arrow-icon">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>

          {/* Hamburger Menu Icon */}
          <button 
            className={`hamburger-btn ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {['home', 'about', 'products', 'brands', 'contact'].map((item) => (
            <li key={item} className="mobile-nav-item">
              <a 
                href={`#${item}`} 
                className={`mobile-nav-link ${activeSection === item ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1).replace('-', ' ')}
              </a>
            </li>
          ))}
          <li className="mobile-nav-item" style={{ marginTop: '24px' }}>
            <a 
              href="#contact" 
              className="btn-mobile-quote"
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              Get a Quote ↗
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
