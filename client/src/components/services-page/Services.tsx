import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const getServicesData = (t: any) => [
  {
    id: "01",
    title: t('services.1.title'),
    description: t('services.1.desc'),
    features: [
      t('services.1.f1'),
      t('services.1.f2'),
      t('services.1.f3'),
      t('services.1.f4'),
      t('services.1.f5')
    ],
    image: "https://images.unsplash.com/photo-1477577314779-8dd53d8e615f?q=80&w=2352&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    badge: t('services.1.badge')
  },
  {
    id: "02",
    title: t('services.2.title'),
    description: t('services.2.desc'),
    features: [
      t('services.2.f1'),
      t('services.2.f2'),
      t('services.2.f3'),
      t('services.2.f4'),
      t('services.2.f5')
    ],
    image: "https://images.unsplash.com/photo-1681505531034-8d67054e07f6?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    badge: t('services.2.badge')
  },
  {
    id: "03",
    title: t('services.3.title'),
    description: t('services.3.desc'),
    features: [
      t('services.3.f1'),
      t('services.3.f2'),
      t('services.3.f3'),
      t('services.3.f4'),
      t('services.3.f5')
    ],
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1200",
    badge: t('services.3.badge')
  }
];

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

export default function ServicesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { t } = useLanguage();
  const servicesData = getServicesData(t);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(".services-heading",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );

      // Staggered cards animation
      cardsRef.current.forEach((card, index) => {
        gsap.fromTo(card,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            delay: index * 0.2,
            ease: "expo.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
            }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="py-24 md:py-32 flex flex-col items-center justify-center px-4 md:px-8 relative overflow-hidden font-sans min-h-screen">
      <Stars />

      {/* Absolute Full-Width Static Quote Strip */}
      <div className="absolute top-0 left-0 w-full h-12 bg-white flex items-center justify-center overflow-hidden z-30">
        <span className="text-black font-bold text-sm md:text-base uppercase tracking-[0.2em] text-center px-4">
          {t('services.quote')}
        </span>
      </div>

      {/* Main Page Heading */}
      <div className="services-heading w-full max-w-[1200px] mx-auto text-center relative z-10 mb-16 md:mb-24 flex flex-col items-center">
        <h2 className="text-sm md:text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-white/50 to-white tracking-[0.3em] uppercase mb-4">
          {t('services.whatWeDo')}
        </h2>
        <h1 className="text-4xl md:text-6xl font-serif text-white tracking-wide" style={{ textShadow: '0 0 30px rgba(255,255,255,0.4)' }}>
          {t('services.ourServices')}
        </h1>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent mt-8"></div>
      </div>

      {/* Glassmorphic Grid Layout */}
      <div className="w-full max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10 mt-8 md:mt-16">
        {servicesData.map((service, index) => (
          <div
            key={service.id}
            ref={(el) => { cardsRef.current[index] = el; }}
            className="group relative rounded-3xl overflow-hidden bg-black/40 border border-white/10 backdrop-blur-2xl transition-all duration-500 hover:border-white/30 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:-translate-y-2 flex flex-col h-full"
          >
            {/* Top Image Section */}
            <div className="relative h-60 w-full overflow-hidden shrink-0">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-5 right-5 z-20 bg-black/40 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                <span className="text-xs font-bold tracking-wider uppercase">{service.badge}</span>
              </div>
            </div>

            {/* Bottom Content Section */}
            <div className="p-8 pt-10 flex flex-col grow">
              <h3 className="text-2xl md:text-3xl font-serif text-white mb-4 tracking-tight transition-transform duration-300 group-hover:translate-x-1">
                {service.title}
              </h3>

              <p className="text-[#a8a4a1] text-sm md:text-base leading-relaxed mb-8 grow transition-colors duration-300 group-hover:text-[#d4d4d4]">
                {service.description}
              </p>

              <div className="space-y-4 border-t border-white/10 pt-6">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-4 group/feature">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover/feature:bg-white group-hover/feature:shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                    <span className="text-sm text-[#8a8a8a] transition-colors duration-300 group-hover/feature:text-white">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
