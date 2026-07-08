"use client";

import React, { useState, useEffect, useRef } from 'react';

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

  const logoElement = (
    <div className="flex items-center space-x-3">
      <img src="/logounity.png" alt="Unity Title" className="h-10 w-auto object-contain" />
    </div>
  );

  return (
    <header className="absolute top-0 left-0 right-0 z-50 flex items-center px-6 py-4">
      <div className="flex items-center justify-between w-full relative">
        <div className="flex items-center space-x-3">
          {logoElement}
        </div>

        <nav className="hidden md:flex items-center space-x-6 absolute left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-lg px-8 py-1.5 rounded-full border border-white/20 shadow-lg">
          {navLinksData.map((link) => (
            <AnimatedNavLink key={link.href} href={link.href}>
              {link.label}
            </AnimatedNavLink>
          ))}
        </nav>
        
        {/* Social Icons (Desktop) */}
        <div className="hidden md:flex items-center space-x-3 hero-social bg-white/10 backdrop-blur-lg px-4 py-1.5 rounded-full border border-white/20 shadow-lg">
          <a href="https://www.facebook.com/UnityTitleGroup" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:scale-110 transition-transform duration-300">
            <img src="/facebook.jpg" alt="Facebook" className="w-full h-full object-cover rounded-full" />
          </a>
          <a href="https://www.instagram.com/unitytitlegroup?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="overflow-hidden hover:scale-110 transition-transform duration-300">
            <img src="/insta.jpg" alt="Instagram" className="w-full h-full object-cover scale-[1.35]" />
          </a>
          <a href="https://www.linkedin.com/company/unitytitlegroup/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="overflow-hidden hover:scale-110 transition-transform duration-300">
            <img src="/linked.jpg" alt="LinkedIn" className="w-full h-full object-cover scale-[1.85]" />
          </a>
        </div>
        <button className="md:hidden p-2 rounded-lg hover:bg-white/10" onClick={toggleMenu} aria-label={isOpen ? 'Close Menu' : 'Open Menu'}>
          {isOpen ? (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          ) : (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4">
          <div className="bg-[rgba(31,31,31,0.8)] backdrop-blur-lg rounded-xl p-4 space-y-4 border border-[rgba(255,255,255,0.1)] shadow-xl">
            <nav className="space-y-3">
              {navLinksData.map((link) => (
                <a key={link.href} href={link.href} className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
                  {link.label}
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
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Resources', href: '#resources' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];
