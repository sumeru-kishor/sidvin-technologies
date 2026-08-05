import React from 'react';
import './Industries.css';

const industriesData = [
  {
    title: 'Automotive Industry',
    img: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=400&q=80',
    description: 'Robotic assembly, error-proofing, torque control tools, and test benches.'
  },
  {
    title: 'Electronic Components Dealings',
    img: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&w=400&q=80',
    description: 'Distribution of active, passive, and electromechanical components including semiconductors, sensors, and connectors.'
  },
  {
    title: 'Conveyor Sensors',
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80',
    description: 'Advanced photoelectric, inductive proximity, and laser distance sensors designed for automated material handling and conveyor networks.'
  },
  {
    title: 'Water Level Controller',
    img: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=400&q=80',
    description: 'High-precision level controllers, float switches, and automated liquid management systems for industrial water treatment and processing.'
  },
  {
    title: 'Solar & Energy',
    img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80',
    description: 'Planetary gearboxes, tracking controllers, and outdoor-rated converters.'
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
