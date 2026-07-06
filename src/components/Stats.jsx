import React, { useState, useEffect, useRef } from 'react';
import './Stats.css';

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(target, 10);
    const duration = 1500; // Animation duration in ms
    const stepTime = 30;   // Update every 30ms for 30fps smooth frames
    const totalSteps = duration / stepTime;
    const increment = Math.ceil(end / totalSteps);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entries[0].target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="stats-section bg-gradient-blue">
      <div className="container stats-container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">
              {isVisible ? <Counter target="25" suffix="+" /> : '0'}
            </div>
            <div className="stat-label">Dealing Brands</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {isVisible ? <Counter target="500" suffix="+" /> : '0'}
            </div>
            <div className="stat-label">Products Showcased</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {isVisible ? <Counter target="400" suffix="+" /> : '0'}
            </div>
            <div className="stat-label">Installations Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {isVisible ? <Counter target="15" suffix="+" /> : '0'}
            </div>
            <div className="stat-label">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}
