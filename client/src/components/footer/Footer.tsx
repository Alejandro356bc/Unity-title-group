import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../../LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const { t } = useLanguage();
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade and slide up the brand content
      gsap.fromTo('.footer-content', 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%'
          }
        }
      );

      // Slide in map from right
      gsap.fromTo('.footer-map', 
        { x: 50, opacity: 0 },
        { 
          x: 0, 
          opacity: 1, 
          duration: 1, 
          ease: 'power3.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%'
          }
        }
      );
      
      // Giant UNTG text reveal
      gsap.fromTo('.footer-giant-text', 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.5, 
          ease: 'expo.out',
          delay: 0.4,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%'
          }
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer 
      ref={footerRef}
      className="relative bg-[#050505] pt-20 pb-10 overflow-hidden font-sans border-t border-white/10"
    >
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2"></div>

      <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">

          {/* Brand & Content (Left) */}
          <div className="footer-content md:w-1/2 mb-8 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">{t('footer.brandTitle')}</h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-md mb-8">
              {t('footer.brandDesc')}
            </p>
            <div className="flex justify-start">
              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20 shadow-[0_4px_20px_rgba(255,255,255,0.05)]">
                <a href="https://www.facebook.com/UnityTitleGroup" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full overflow-hidden border-[2.5px] border-white hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center justify-center">
                  <img src="/facebook.jpg" alt="Facebook" className="w-full h-full object-cover" />
                </a>
                <a href="https://www.instagram.com/unitytitlegroup?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full overflow-hidden border-[2.5px] border-white hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center justify-center">
                  <img src="/insta.jpg" alt="Instagram" className="w-full h-full object-cover scale-[1.35]" />
                </a>
                <a href="https://www.linkedin.com/company/unitytitlegroup/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-8 h-8 rounded-full overflow-hidden hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center justify-center">
                  <img src="/linked.jpg" alt="LinkedIn" className="w-full h-full object-cover scale-[1.45]" />
                </a>
              </div>
            </div>
          </div>

          {/* Map Image (Right) */}
          <div className="footer-map md:w-1/2 flex justify-center md:justify-end">
            <a href="https://maps.app.goo.gl/i9pixVXwemNQSgZp8" target="_blank" rel="noopener noreferrer" className="w-full max-w-[400px] p-2.5 rounded-3xl bg-[#0a0a0a] shadow-[-8px_-8px_16px_rgba(255,255,255,0.05),8px_8px_16px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:scale-[1.02] border border-white block cursor-pointer">
              <div className="rounded-2xl overflow-hidden w-full h-full relative">
                <div className="absolute inset-0 shadow-[inset_-4px_-4px_8px_rgba(255,255,255,0.05),inset_4px_4px_8px_rgba(0,0,0,0.8)] pointer-events-none z-10 border border-white/10 rounded-2xl"></div>
                <img src="/maps.png" alt="Location Map" className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          </div>
        </div>

      </div>

      {/* Massive UNTG Background Text */}
      <div className="footer-giant-text w-full flex justify-center items-end overflow-hidden mt-4 pointer-events-none select-none">
        <h1 className="text-[25vw] md:text-[22vw] font-black leading-[0.75] text-transparent bg-clip-text bg-gradient-to-b from-white/60 via-white/20 to-transparent tracking-tighter">
          UNTG
        </h1>
      </div>

      {/* Bottom Section (All rights reserved) */}
      <div className="w-full flex justify-center items-center pb-4 mt-2 z-20 relative text-white/30 text-[10px] md:text-xs tracking-widest uppercase">
        <p>&copy; {new Date().getFullYear()} {t('footer.rights')}</p>
      </div>
    </footer>
  );
}
