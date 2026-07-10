import { Navbar as Nav } from './Nav.jsx';
import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../LanguageContext';
import gsap from 'gsap';

export default function Hero() {
  const [shift, setShift] = useState(false);
  const { t } = useLanguage();
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.fromTo('.hero-element', 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          stagger: 0.15, 
          ease: "expo.out",
          delay: 0.2
        }
      );
    }, heroRef);
    
    return () => ctx.revert();
  }, []);

  const handleNavClick = () => {
    setShift(true);
    setTimeout(() => setShift(false), 500);
  };

  return (
    <section id="top" ref={heroRef} className="relative w-full min-h-screen flex flex-col bg-[#050505] overflow-hidden">
      {/* Background Image & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/reference.png" 
          alt="A two-story home at dusk" 
          className="w-full h-full object-cover transform scale-105 transition-transform duration-[20s] ease-out hover:scale-100"
        />
        {/* Seamless blend into the dark theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#050505]/70 to-[#050505] z-10 pointer-events-none"></div>
      </div>

      {/* Navigation Layer */}
      <div className="relative z-50 w-full">
        <Nav onNavClick={handleNavClick} />
      </div>

      {/* Main Content */}
      <div 
        className={`relative z-20 flex-grow flex flex-col justify-center items-center text-center px-4 transition-transform duration-500 ease-out ${shift ? 'translate-x-1' : ''}`}
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          {/* Subtle Badge */}
          <div className="hero-element mb-6 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.05)] text-xs font-bold tracking-widest uppercase text-white/80">
            {t('hero.badge')}
          </div>
          
          {/* Main Headline */}
          <h1 className="hero-element text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tight mb-2 drop-shadow-2xl">
            {t('hero.title')}
          </h1>
          
          <h2 className="hero-element text-2xl md:text-3xl text-white/90 font-light tracking-wide mb-8 drop-shadow-lg">
            {t('hero.subtitle')}
          </h2>

          {/* Location Info (Glassmorphic Card) */}
          <div className="hero-element mt-8 px-8 py-4 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-2xl shadow-2xl transition-all duration-500 hover:border-white/30 hover:bg-black/50 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
            <p className="text-white/70 text-sm md:text-base leading-relaxed tracking-wider uppercase font-medium flex items-center justify-center gap-2">
              <span className="text-white">📍</span>
              {t('hero.address')} <span className="hidden md:inline"> &bull; </span> {t('hero.city')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
