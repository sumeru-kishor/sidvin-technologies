import React from 'react';
import './Industries.css';

const industriesData = [
  {
    title: 'Automotive Industry',
    img: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=400&q=80',
    description: 'Robotic assembly, error-proofing, torque control tools, and test benches.'
  },
  {
    title: 'Food & Beverage',
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
    description: 'IP69K washdown sensors, IO-Link connectivity, and automated sorting networks.'
  },
  {
    title: 'Pharmaceuticals',
    img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80',
    description: 'AI vision inspection, cleanroom components, barcode tracking, and safety doors.'
  },
  {
    title: 'Tyre Manufacturing',
    img: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=400&q=80',
    description: 'Heavy duty proximity sensors, encoders, and safety laser scanners.'
  },
  {
    title: 'Solar & Energy',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80',
    description: 'Planetary gearboxes, tracking controllers, and outdoor-rated converters.'
  },
  {
    title: 'Oil & Gas / Chemical',
    img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80',
    description: 'Intrinsically safe barriers, ex-proof sensors, and flow/pressure transmitters.'
  }
];

export function Industries() {
  return (
    <section className="industries-section section-padding">
      <div className="container">
        <div className="text-center mb-60">
          <span className="badge-blue">Where We Focus</span>
          <h2 className="section-title text-center">Focusing on <span className="text-blue">Core Industries</span></h2>
          <p className="section-subtitle-text">We deploy advanced solutions engineered for specific production environmental requirements.</p>
        </div>
        <div className="industries-grid">
          {industriesData.map((item, idx) => (
            <div key={idx} className="industry-card hover-lift">
              <div className="industry-img-container">
                <img src={item.img} alt={item.title} className="industry-img" />
                <div className="industry-img-overlay"></div>
              </div>
              <div className="industry-info">
                <h3 className="industry-title">{item.title}</h3>
                <p className="industry-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
