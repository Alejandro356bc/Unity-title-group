import { Navbar as Nav } from './Nav.jsx';
import { useState } from 'react';

export default function Hero() {
  const [shift, setShift] = useState(false);

  const handleNavClick = () => {
    setShift(true);
    setTimeout(() => setShift(false), 500);
  };

  return (
    <header className="hero" id="top">
      <img src="/reference.png" alt="A two-story home at dusk" className="hero-img" />
      <div className="hero-overlay" aria-label="Hero overlay"></div>

      <Nav onNavClick={handleNavClick} />

      <div className="hero-content" style={{ '--shift-x': shift ? '5px' : '0' }}>
        <div className="hero-cta-row">
        </div>
      </div>

      <div className="hero-bottom">
        <div className="hero-social">
          <a href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
              <path d="M14 9h3V6h-3c-2 0-3 1-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9z" />
            </svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
            </svg>
          </a>
          <a href="#" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 13v4" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
