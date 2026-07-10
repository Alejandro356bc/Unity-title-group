"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../LanguageContext';
import gsap from 'gsap';

const AnimatedNavLink = ({ href, children }) => {
  return (
    <a href={href} className="group relative inline-flex items-center px-2 py-1 text-sm font-medium text-gray-200 hover:text-white transition-colors duration-300">
      <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
      {children}
    </a>
  );
};

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [headerShapeClass, setHeaderShapeClass] = useState('rounded-xl');
  const shapeTimeoutRef = useRef(null);
  const { language, setLanguage, t } = useLanguage();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (shapeTimeoutRef.current) {
      clearTimeout(shapeTimeoutRef.current);
    }

    if (isOpen) {
      setHeaderShapeClass('rounded-xl');
    } else {
      shapeTimeoutRef.current = setTimeout(() => {
        setHeaderShapeClass('rounded-xl');
      }, 300);
    }

    return () => {
      if (shapeTimeoutRef.current) {
        clearTimeout(shapeTimeoutRef.current);
      }
    };
  }, [isOpen]);

  // GSAP Entry Animation
  const navRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.1 }
      );
    }, navRef);
    return () => ctx.revert();
  }, []);

  const logoElement = (
    <div className="flex items-center space-x-3">
      <img src="/logounity.png" alt="Unity Title" className="h-10 w-auto object-contain" />
    </div>
  );

  return (
    <header ref={navRef} className="absolute top-0 left-0 right-0 z-50 flex flex-col px-6 py-4">
      <div className="flex items-center justify-between w-full relative">
        <div className="flex items-center space-x-3">
          {logoElement}
        </div>

        <nav className="hidden md:flex items-center space-x-6 absolute left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-lg px-8 py-1.5 rounded-full border border-white/20 shadow-lg">
          {navLinksData.map((link) => (
            <AnimatedNavLink key={link.href} href={link.href}>
              {t(link.labelKey)}
            </AnimatedNavLink>
          ))}
        </nav>
        
        <div className="flex items-center space-x-3">
          {/* Language Switcher */}
          <div className="flex items-center bg-white/10 backdrop-blur-lg rounded-full border border-white/20 p-0.5 shadow-sm">
            <button 
              onClick={() => setLanguage('en')}
              className={`text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-sm transition-all ${language === 'en' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('es')}
              className={`text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full transition-all ${language === 'es' ? 'bg-white text-black shadow-sm' : 'text-white/60 hover:text-white'}`}
            >
              ES
            </button>
          </div>

          <button className="md:hidden p-2 rounded-lg hover:bg-white/10" onClick={toggleMenu} aria-label={isOpen ? 'Close Menu' : 'Open Menu'}>
            {isOpen ? (
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            ) : (
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4">
          <div className="bg-[rgba(31,31,31,0.8)] backdrop-blur-lg rounded-xl p-4 space-y-4 border border-[rgba(255,255,255,0.1)] shadow-xl">
            <nav className="space-y-3">
              {navLinksData.map((link) => (
                <a key={link.href} href={link.href} className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
                  {t(link.labelKey)}
                </a>
              ))}
            </nav>

          </div>
        </div>
      )}
    </header>
  );
}

// NavLinks data (moved outside component to avoid recreation on render)
const navLinksData = [
  { labelKey: 'nav.home', href: '#home' },
  { labelKey: 'nav.services', href: '#services' },
  { labelKey: 'nav.resources', href: '#resources' },
  { labelKey: 'nav.about', href: '#about' },
  { labelKey: 'nav.contact', href: '#contact' },
];
