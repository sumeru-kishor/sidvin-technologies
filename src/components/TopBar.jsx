import React from 'react';
import './TopBar.css';

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-container">
        <div className="topbar-left">
          <a href="mailto:info@sidvintechnologies.com" className="topbar-link">
            <svg className="topbar-icon" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            info@sidvintechnologies.com
          </a>
          <a href="https://wa.me/919019346834" target="_blank" rel="noopener noreferrer" className="topbar-link">
            <svg className="topbar-icon" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.758.459 3.412 1.259 4.867l-1.283 4.697 4.81-1.262c1.4.764 2.99 1.186 4.702 1.186 5.506 0 9.988-4.482 9.988-9.988s-4.482-9.988-9.988-9.988zm4.996 14.184c-.217.611-1.258 1.196-1.737 1.256-.479.06-1.12.12-3.109-.705-2.544-1.056-4.148-3.666-4.275-3.837-.127-.171-1.03-1.371-1.03-2.617 0-1.246.654-1.859.887-2.106.233-.247.509-.308.68-.308.17 0 .341.001.489.008.157.007.369-.06.577.444.217.525.742 1.81.808 1.942.066.133.11.288.022.464-.088.176-.133.288-.266.444-.133.156-.279.348-.398.468-.133.133-.271.278-.116.544.156.265.69 1.135 1.48 1.839.816.726 1.503.951 1.768 1.084.266.133.42-.11.575-.288.156-.177.663-.773.84-1.038.177-.265.353-.221.597-.132.243.088 1.547.73 1.812.863.265.133.442.199.509.309.066.11.066.635-.151 1.246z" />
            </svg>
            +91 90193 46834 (WhatsApp)
          </a>
        </div>
        <div className="topbar-right">
          <span className="topbar-text">ISO 9001:2015 Certified Provider</span>
        </div>
      </div>
    </div>
  );
}
