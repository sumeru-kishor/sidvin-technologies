import React, { useState } from 'react';
import './Contact.css';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone)) {
      tempErrors.phone = 'Please enter a valid phone number';
    }
    
    if (!formData.message.trim()) tempErrors.message = 'Message content is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
      // Clear success screen after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container">
        <div className="text-center mb-60">
          <span className="badge-blue">Get In Touch</span>
          <h2 className="section-title text-center">Contact <span className="text-blue">Sidvin Technologies</span></h2>
          <p className="section-subtitle-text">Have a project or product requirement? Send us a message and our team will get back to you shortly.</p>
        </div>

        <div className="contact-grid">
          {/* Contact Details Card */}
          <div className="contact-info-card">
            <h3 className="card-title">Contact Information</h3>
            <p className="card-desc">Reach out to us directly or fill out the form, and we will get back to you within 24 hours.</p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon bg-gradient-blue">
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.758.459 3.412 1.259 4.867l-1.283 4.697 4.81-1.262c1.4.764 2.99 1.186 4.702 1.186 5.506 0 9.988-4.482 9.988-9.988s-4.482-9.988-9.988-9.988zm4.996 14.184c-.217.611-1.258 1.196-1.737 1.256-.479.06-1.12.12-3.109-.705-2.544-1.056-4.148-3.666-4.275-3.837-.127-.171-1.03-1.371-1.03-2.617 0-1.246.654-1.859.887-2.106.233-.247.509-.308.68-.308.17 0 .341.001.489.008.157.007.369-.06.577.444.217.525.742 1.81.808 1.942.066.133.11.288.022.464-.088.176-.133.288-.266.444-.133.156-.279.348-.398.468-.133.133-.271.278-.116.544.156.265.69 1.135 1.48 1.839.816.726 1.503.951 1.768 1.084.266.133.42-.11.575-.288.156-.177.663-.773.84-1.038.177-.265.353-.221.597-.132.243.088 1.547.73 1.812.863.265.133.442.199.509.309.066.11.066.635-.151 1.246z" />
                  </svg>
                </div>
                <div>
                  <h4 className="info-label">WhatsApp & Phone</h4>
                  <a href="https://wa.me/919019346834" target="_blank" rel="noopener noreferrer" className="info-value">+91 90193 46834</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon bg-gradient-blue">
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="info-label">Email Address</h4>
                  <a href="mailto:info@sidvintechnologies.com" className="info-value">info@sidvintechnologies.com</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon bg-gradient-blue">
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="info-label">Office Address</h4>
                  <p className="info-value">
                    31 sapthagirinilaya D group layout Srigandhakaval Bangalore 560091
                  </p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon bg-gradient-blue">
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="info-label">GST Number</h4>
                  <p className="info-value">29AJWPR8589G3ZT</p>
                </div>
              </div>
            </div>

            {/* Google Map Mockup */}
            <div className="map-mockup-wrapper">
              <div className="map-mockup">
                <span className="map-pin">📍</span>
                <span className="map-text">Interactive Map (Srigandhakaval, Bangalore)</span>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="contact-form-card">
            {submitSuccess ? (
              <div className="form-success-state">
                <div className="success-icon bg-gradient-blue">✓</div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out to Sidvin Technologies. Our technical sales team will review your inquiry and contact you shortly.</p>
                <button 
                  className="btn-primary" 
                  style={{ marginTop: '20px' }}
                  onClick={() => setSubmitSuccess(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <h3 className="form-title">Send An Inquiry</h3>
                
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      placeholder="name@company.com"
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      className={`form-input ${errors.phone ? 'error' : ''}`}
                      placeholder="e.g. +91 99999 99999"
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="5" 
                    value={formData.message} 
                    onChange={handleInputChange} 
                    className={`form-textarea ${errors.message ? 'error' : ''}`}
                    placeholder="Detail your industrial requirements (brand, product lines, quantities)..."
                  ></textarea>
                  {errors.message && <span className="error-text">{errors.message}</span>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="btn-primary form-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
