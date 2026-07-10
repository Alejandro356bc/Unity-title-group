import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../LanguageContext';
import { Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Stars = () => {
  const stars = Array.from({ length: 120 }).map((_, i) => {
    const size = Math.random() * 2.5 + 0.5;
    const duration = Math.random() * 3 + 2;
    const delay = Math.random() * 5;
    return (
      <div
        key={i}
        className="absolute bg-white rounded-full"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          animation: `twinkle ${duration}s infinite ease-in-out`,
          animationDelay: `${delay}s`,
          opacity: Math.random(),
        }}
      />
    );
  });
  return (
    <div className="absolute inset-0 bg-[#050505] overflow-hidden pointer-events-none z-0">
      <style>{`
        @keyframes twinkle {
          0% { opacity: 0.1; transform: scale(0.8); box-shadow: 0 0 0 rgba(255,255,255,0); }
          50% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 8px rgba(255,255,255,0.8); }
          100% { opacity: 0.1; transform: scale(0.8); box-shadow: 0 0 0 rgba(255,255,255,0); }
        }
      `}</style>
      {stars}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(25,20,50,0.3)_0%,rgba(0,0,0,0)_100%)]"></div>
    </div>
  );
};

export default function Contact() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5001/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert(t('contact.alert'));
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Network error. Please make sure the server is running and try again.');
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading section animation (slide in from left)
      gsap.fromTo('.contact-left > *', 
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );

      // Form items animation (slide in from right & stagger)
      gsap.fromTo('.contact-form-item',
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-24 md:py-32 flex items-center justify-center px-4 md:px-8 relative overflow-hidden font-sans min-h-screen bg-[#050505]"
    >
      <Stars />

      {/* Background glow effects */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="w-full max-w-[1200px] mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 -mt-24 md:-mt-40">

        {/* Left Side: Headings */}
        <div className="contact-left text-left flex flex-col items-start w-full md:w-1/2">
          <h2 className="text-xs md:text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-white/50 to-white tracking-[0.3em] uppercase mb-4">
            {t('contact.title')}
          </h2>
          <h1 className="text-5xl md:text-7xl font-serif text-white tracking-wide" style={{ textShadow: '0 0 30px rgba(255,255,255,0.4)' }}>
            {t('contact.subtitle')}
          </h1>
          <div className="w-24 h-[1px] bg-gradient-to-r from-white/50 to-transparent mt-8 mb-6"></div>
          <p className="text-white/60 max-w-md text-sm leading-relaxed">
            {t('contact.desc')}
          </p>
          <div className="mt-10 inline-flex">
            <a href="tel:4028843650" className="flex items-center gap-3 bg-white/10 backdrop-blur-lg px-6 py-3.5 rounded-full border border-white/20 shadow-lg group hover:bg-white/20 transition-all">
              <Phone className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
              <span className="text-lg md:text-xl font-sans font-bold text-white tracking-widest lining-nums">  
                402.884.3650
              </span>
            </a>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 flex justify-end">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[450px] bg-black/40 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 md:p-8 shadow-[0_0_40px_rgba(255,255,255,0.05)] flex flex-col gap-4"
          >
            <div className="contact-form-item flex flex-col gap-1.5">
              <label htmlFor="name" className="text-white/70 text-xs tracking-wider uppercase ml-1">{t('contact.name')}</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all"
                placeholder={t('contact.placeholder.name')}
              />
            </div>

            <div className="contact-form-item flex flex-col gap-1.5">
              <label htmlFor="email" className="text-white/70 text-xs tracking-wider uppercase ml-1">{t('contact.email')}</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all"
                placeholder={t('contact.placeholder.email')}
              />
            </div>

            <div className="contact-form-item flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-white/70 text-xs tracking-wider uppercase ml-1">{t('contact.phone')}</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all"
                placeholder={t('contact.placeholder.phone')}
              />
            </div>

            <div className="contact-form-item flex flex-col gap-1.5">
              <label htmlFor="subject" className="text-white/70 text-xs tracking-wider uppercase ml-1">{t('contact.subject')}</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all"
                placeholder={t('contact.placeholder.subject')}
              />
            </div>

            <div className="contact-form-item flex flex-col gap-1.5">
              <label htmlFor="message" className="text-white/70 text-xs tracking-wider uppercase ml-1">{t('contact.message')}</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all resize-none"
                placeholder={t('contact.placeholder.message')}
              />
            </div>

            <button
              type="submit"
              className="contact-form-item mt-2 w-full bg-white text-black font-bold uppercase tracking-widest text-xs py-3.5 rounded-lg hover:bg-white/90 hover:scale-[1.02] transition-all active:scale-[0.98]"
            >
              {t('contact.submit')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
