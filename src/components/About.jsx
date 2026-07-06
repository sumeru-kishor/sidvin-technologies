import React from 'react';
import './About.css';

export function About() {
  return (
    <section id="about" className="about-section section-padding">
      <div className="container">
        <div className="about-grid">
          <div className="about-text-content">
            <span className="badge-blue">Who We Are</span>
            <h2 className="section-title">Your Complete <span className="text-blue">Industrial Automation</span> Integrator</h2>
            <p className="about-desc">
              Sidvin Technologies is a leading provider of state-of-the-art industrial automation products and engineered solutions. We serve as a trusted sales and integration partner for over 25+ premium global manufacturers.
            </p>
            <p className="about-desc">
              Our core objective is to surpass client expectations by providing innovative solutions, exceptional technical support, and premium value. We enable modern manufacturing plants to enhance their process safety, efficiency, and overall productivity.
            </p>
            <div className="values-list">
              <div className="value-item">
                <div className="value-icon-wrapper">
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <h4 className="value-title">100% Genuine Components</h4>
                  <p className="value-text">All products are sourced directly from authorized global manufacturers.</p>
                </div>
              </div>
              <div className="value-item">
                <div className="value-icon-wrapper">
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <div>
                  <h4 className="value-title">End-to-End Engineering</h4>
                  <p className="value-text">We consult, select, and integrate standard solutions for plant floor challenges.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-visual">
            <div className="about-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80" 
                alt="About Sidvin Technologies" 
                className="about-img"
              />
              <div className="experience-badge">
                <span className="years">15+</span>
                <span className="exp-text">Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
