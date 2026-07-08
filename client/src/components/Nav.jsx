"use client";

import React, { useState, useEffect, useRef } from 'react';

const AnimatedNavLink = ({ href, children }) => {
  return (
    <a href={href} className="group relative inline-flex items-center px-2 pt-2 text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300">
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
      <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-400 to-white">
        Unity Title
      </span>
    </div>
  );

  const loginButtonElement = (
    <button className="px-4 py-2 sm:px-3 text-xs sm:text-sm font-medium rounded-lg border border-transparent bg-gradient-to-r from-gray-500 to-gray-600 text-white hover:from-gray-400 hover:to-gray-500 transition-all duration-300 shadow-lg w-full sm:w-auto">
      LogIn
    </button>
  );

  const signupButtonElement = (
    <button className="mt-2 px-4 py-2 sm:px-3 text-xs sm:text-sm font-medium rounded-lg border border-transparent bg-gradient-to-br from-indigo-500 to-pink-500 text-white hover:from-indigo-400 hover:to-pink-400 transition-all duration-300 shadow-lg w-full sm:w-auto">
      Signup
    </button>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center px-6 py-4 backdrop-blur-lg bg-[rgba(31,31,31,0.6)] border-b border-[rgba(255,255,255,0.1)] shadow-lg">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center space-x-3">
          {logoElement}
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          {navLinksData.map((link) => (
            <AnimatedNavLink key={link.href} href={link.href}>
              {link.label}
            </AnimatedNavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-3">
          {loginButtonElement}
          {signupButtonElement}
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
            <div className="space-y-3">
              {loginButtonElement}
              {signupButtonElement}
            </div>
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
