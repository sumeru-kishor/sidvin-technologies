import React from 'react';
import './Brands.css';

const allBrandsList = [
  'Advantech', 'Atlas Copco', 'Balluff', 'Banner Engineering', 'Bonfiglioli',
  'Cognex', 'Contrinex', 'Cosmo Instruments', 'Desoutter', 'Duro Drive',
  'ELCO', 'Euchner', 'FANUC', 'Focus', 'Galvo (Laser Marking)',
  'Henkel', 'ifm', 'IPA Load Cell', 'Keyence', 'Kistler',
  'Murrelektronik', 'Pepperl+Fuchs', 'Bosch Rexroth', 'SICK', 'Siemens'
];

export function Brands() {
  // Duplicate list for infinite scrolling marquee
  const scrollingBrands = [...allBrandsList, ...allBrandsList];

  const handleBrandClick = (brandName) => {
    // Smooth scroll to the products section and trigger search/highlight if possible
    const productsSection = document.getElementById('products');
    if (productsSection) {
      window.scrollTo({
        top: productsSection.offsetTop - 88,
        behavior: 'smooth'
      });
      // Optionally trigger the search input in Products component (can be wired via parents or just scroll there)
      const searchInput = document.querySelector('.search-input');
      if (searchInput) {
        searchInput.value = brandName;
        // Trigger synthetic input change
        const event = new Event('input', { bubbles: true });
        // React 15/16/19 tracker
        const tracker = searchInput._valueTracker;
        if (tracker) {
          tracker.setValue('');
        }
        searchInput.dispatchEvent(event);
        // Focus the search input
        searchInput.focus();
      }
    }
  };

  return (
    <section id="brands" className="brands-section section-padding">
      <div className="container">
        <div className="text-center mb-40">
          <span className="badge-blue">Authorized Partners</span>
          <h2 className="section-title text-center">Dealing <span className="text-blue">Global Brands</span></h2>
          <p className="section-subtitle-text">We supply genuine components from world-class manufacturing leaders in automation technology.</p>
        </div>
      </div>

      {/* Auto Scrolling Marquee Carousel */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {scrollingBrands.map((brand, idx) => (
            <div key={idx} className="marquee-item" onClick={() => handleBrandClick(brand)}>
              <span className="marquee-brand-logo-badge">
                <span className="bullet"></span>
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="container" style={{ marginTop: '60px' }}>
        <h3 className="grid-heading">Responsive Brand Grid</h3>
        <div className="brands-grid-container">
          {allBrandsList.map((brand, idx) => (
            <div 
              key={idx} 
              className="brand-grid-card hover-lift"
              onClick={() => handleBrandClick(brand)}
            >
              <div className="brand-grid-logo-box">
                <svg className="brand-grid-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <span className="brand-grid-name">{brand}</span>
              <span className="brand-grid-arrow">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
