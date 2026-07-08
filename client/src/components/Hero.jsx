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

      <div className="hero-content" style={{ '--shift-x': shift ? '5px' : '0px' }}>
        <h1 className="[text-shadow:0_3px_8px_rgba(0,0,0,0.9)]">
          Comprehensive Title Services
        </h1>
        <p className="text-3xl md:text-4xl text-white/90 mt-2 font-bold tracking-wide text-center">
          <span className="[text-shadow:0_3px_8px_rgba(0,0,0,0.9)]">
            Unity Title Group
          </span>
          <span className="block text-base md:text-lg font-normal mt-2 [text-shadow:0_3px_8px_rgba(0,0,0,0.9)]">
            5723 F Street<br />Omaha, NE 68117
          </span>
        </p>
        <div className="hero-cta-row">
        </div>
      </div>


    </header>
  );
}
