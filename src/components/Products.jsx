import React, { useState } from 'react';
import './Products.css';

const categories = [
  'All',
  'Sensors & Vision',
  'Controllers & PLCs',
  'Motors & Gearboxes',
  'Assembly & Robotics',
  'Industrial Systems'
];

const brandsData = [
  {
    name: 'Siemens',
    category: 'Controllers & PLCs',
    description: 'Industry-leading controllers, remote I/O, HMI screens, SCADA and drive systems.',
    products: [
      'SIMATIC S7-1200', 'SIMATIC S7-1500', 'HMI Panels', 'SINAMICS Drives',
      'Servo Motors', 'SCALANCE Switches', 'Industrial PCs', 'ET200 Remote I/O',
      'SITOP Power Supplies', 'Circuit Breakers', 'Contactors', 'Relays',
      'Safety PLCs', 'Safety Relays', 'Industrial Ethernet Modules',
      'PROFINET Components', 'WinCC SCADA', 'TIA Portal'
    ]
  },
  {
    name: 'Advantech',
    category: 'Controllers & PLCs',
    description: 'Rugged hardware for edge computing, telemetry gateways, and data acquisition.',
    products: ['Industrial PCs', 'HMI', 'IoT Gateways', 'Edge Controllers', 'Embedded Computers']
  },
  {
    name: 'Atlas Copco',
    category: 'Assembly & Robotics',
    description: 'Precision electric assembly tools, air compression devices and control stations.',
    products: ['Electric Screwdrivers', 'Torque Tools', 'Controllers', 'Air Compressors']
  },
  {
    name: 'Balluff',
    category: 'Sensors & Vision',
    description: 'Premium tracking solutions, distance sensors, and network integration modules.',
    products: ['Sensors', 'RFID Systems', 'IO-Link Masters', 'Linear Position Sensors']
  },
  {
    name: 'Banner Engineering',
    category: 'Sensors & Vision',
    description: 'Photoelectric switches, warning indicators, and advanced optical security systems.',
    products: ['Photoelectric Sensors', 'Safety Light Curtains', 'Vision Sensors', 'LED Indicators']
  },
  {
    name: 'Bonfiglioli',
    category: 'Motors & Gearboxes',
    description: 'High-torque transmission units, drive systems and vector frequency inverters.',
    products: ['Gearboxes', 'Gear Motors', 'Planetary Gearboxes', 'Inverters']
  },
  {
    name: 'Cognex',
    category: 'Sensors & Vision',
    description: 'Leading global vision sensors, matrix readers, and deep-learning visual inspection systems.',
    products: ['Vision Cameras', 'Barcode Readers', 'Vision Sensors', 'AI Inspection Systems']
  },
  {
    name: 'Contrinex',
    category: 'Sensors & Vision',
    description: 'Miniature inductive proximity switches, safety sensors, and sub-miniature RFID.',
    products: ['Inductive Sensors', 'Photoelectric Sensors', 'RFID Systems', 'Safety Sensors']
  },
  {
    name: 'Cosmo Instruments',
    category: 'Industrial Systems',
    description: 'Precision air leak testers and pressure-differential check systems.',
    products: ['Leak Testers', 'Air Leak Detectors', 'Pressure Testers']
  },
  {
    name: 'Desoutter',
    category: 'Assembly & Robotics',
    description: 'Handheld electric nutrunners, programmable torque modules, and quality control systems.',
    products: ['Electric Nutrunners', 'Torque Controllers', 'Assembly Software']
  },
  {
    name: 'Duro Drive',
    category: 'Motors & Gearboxes',
    description: 'Robust AC motor units, compact gear reducers, and general purpose drivers.',
    products: ['Gear Motors', 'AC Motors', 'Gear Reducers']
  },
  {
    name: 'ELCO',
    category: 'Sensors & Vision',
    description: 'Precision incremental/absolute rotary encoders and industrial counters.',
    products: ['Rotary Encoders', 'Sensors', 'Counters']
  },
  {
    name: 'Euchner',
    category: 'Assembly & Robotics',
    description: 'Advanced guard door interlocking safety switches, emergency systems and keys.',
    products: ['Safety Door Locks', 'Interlock Switches', 'Safety Keys', 'Emergency Stop Devices']
  },
  {
    name: 'FANUC',
    category: 'Assembly & Robotics',
    description: 'Multi-axis industrial robots, high-speed servo motors, and CNC controllers.',
    products: ['Industrial Robots', 'Robot Controllers', 'Servo Motors', 'CNC Systems']
  },
  {
    name: 'Focus',
    category: 'Sensors & Vision',
    description: 'High-speed industrial cameras and standalone micro-vision solutions.',
    products: ['Industrial Cameras', 'Vision Systems']
  },
  {
    name: 'Galvo (Laser Marking)',
    category: 'Industrial Systems',
    description: 'Galvanometer marking laser heads, controller cards, and fiber laser sources.',
    products: ['Galvanometer Scan Heads', 'Laser Marking Controllers', 'Fiber Laser Systems']
  },
  {
    name: 'Henkel',
    category: 'Industrial Systems',
    description: 'LOCTITE brand industrial threadlockers, sealants, and adhesive dispensers.',
    products: ['LOCTITE Adhesives', 'Sealants', 'Thread Lockers', 'Dispensing Systems']
  },
  {
    name: 'ifm',
    category: 'Sensors & Vision',
    description: 'Robust process sensors for flow, pressure, temperature, and universal IO-Link systems.',
    products: ['Proximity Sensors', 'Flow Sensors', 'Pressure Sensors', 'IO-Link Devices']
  },
  {
    name: 'IPA Load Cell',
    category: 'Sensors & Vision',
    description: 'High-accuracy load cells, force transducers, and weight-indicator amplifiers.',
    products: ['Load Cells', 'Force Sensors', 'Weighing Modules']
  },
  {
    name: 'Keyence',
    category: 'Sensors & Vision',
    description: 'High-end laser sensors, laser scanners, visual systems, and micro-PLCs.',
    products: [
      'Safety Light Curtains', 'Safety Door Switches', 'Vision Cameras',
      'Laser Sensors', 'Barcode Readers', 'PLCs', 'Measurement Sensors'
    ]
  },
  {
    name: 'Kistler',
    category: 'Sensors & Vision',
    description: 'High-response piezoelectric force, torque, and pressure sensors with amplifiers.',
    products: ['Force Sensors', 'Torque Sensors', 'Pressure Sensors', 'Charge Amplifiers']
  },
  {
    name: 'Murrelektronik',
    category: 'Industrial Systems',
    description: 'Switched-mode power supplies, decentralized I/O blocks, and custom cable assemblies.',
    products: ['Power Supplies', 'IO Modules', 'Interface Modules', 'Connectors']
  },
  {
    name: 'Pepperl+Fuchs',
    category: 'Sensors & Vision',
    description: 'Intrinsically safe galvanic isolators, explosion-proof barriers, and proximity devices.',
    products: ['Proximity Sensors', 'Intrinsically Safe Barriers', 'RFID Systems', 'Encoders']
  },
  {
    name: 'Bosch Rexroth',
    category: 'Controllers & PLCs',
    description: 'High-performance motion controllers, hydraulic valves, and linear guides.',
    products: ['PLCs', 'Servo Drives', 'Servo Motors', 'Hydraulics', 'Pneumatics', 'Linear Guides']
  },
  {
    name: 'SICK',
    category: 'Sensors & Vision',
    description: 'Accurate safety laser scanners, industrial encoders, LiDAR devices, and light curtains.',
    products: ['Safety Laser Scanners', 'Photoelectric Sensors', 'Encoders', 'LiDAR', 'Safety Light Curtains']
  }
];

export function Products() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeBrand, setActiveBrand] = useState(null);

  const filteredBrands = brandsData.filter(brand => {
    const matchesCategory = selectedCategory === 'All' || brand.category === selectedCategory;
    const matchesSearch = brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brand.products.some(product => product.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="products-section section-padding">
      <div className="container">
        <div className="text-center mb-60">
          <span className="badge-blue">Product Catalog</span>
          <h2 className="section-title text-center">Explore Our <span className="text-blue">Offerings</span></h2>
          <p className="section-subtitle-text">Browse premium industrial components from global manufacturers, filtered by category or search query.</p>
        </div>

        {/* Filter & Search Bar */}
        <div className="filter-search-container">
          <div className="search-box-wrapper">
            <svg className="search-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search manufacturers or products (e.g. PLC, Sensor, Siemens...)" 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="clear-search" onClick={() => setSearchTerm('')}>&times;</button>
            )}
          </div>

          <div className="category-tags">
            {categories.map((cat) => (
              <button 
                key={cat} 
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Brands Grid */}
        {filteredBrands.length > 0 ? (
          <div className="brands-grid-layout">
            {filteredBrands.map((brand, idx) => (
              <div key={idx} className="brand-card-item hover-lift">
                <div className="brand-card-header">
                  <span className="brand-tag">{brand.category}</span>
                  <h3 className="brand-card-name">{brand.name}</h3>
                </div>
                <p className="brand-card-desc">{brand.description}</p>
                <div className="brand-card-action">
                  <button 
                    className="view-products-btn"
                    onClick={() => setActiveBrand(brand)}
                  >
                    View Products
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginLeft: '4px' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results-found">
            <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3>No results found</h3>
            <p>Try searching for a different keyword or changing category filter tags.</p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {activeBrand && (
        <div className="product-modal-backdrop" onClick={() => setActiveBrand(null)}>
          <div className="product-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="brand-tag">{activeBrand.category}</span>
                <h3 className="modal-title">{activeBrand.name}</h3>
              </div>
              <button className="modal-close-btn" onClick={() => setActiveBrand(null)}>&times;</button>
            </div>
            <div className="modal-body">
              <p className="modal-desc">{activeBrand.description}</p>
              <h4 className="modal-product-heading">Standard Products Offered:</h4>
              <div className="modal-products-list">
                {activeBrand.products.map((product, idx) => (
                  <div key={idx} className="modal-product-item">
                    <span className="bullet-dot"></span>
                    <span className="product-name-text">{product}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <a 
                href="#contact" 
                className="btn-primary" 
                onClick={(e) => {
                  setActiveBrand(null);
                  const el = document.getElementById('contact');
                  if (el) {
                    window.scrollTo({
                      top: el.offsetTop - 88,
                      behavior: 'smooth'
                    });
                  }
                }}
              >
                Inquire About {activeBrand.name} Products
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
