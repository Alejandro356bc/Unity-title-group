import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchServices } from '../api/services.js';
import { ServiceIcon } from './icons.jsx';

// Initialize GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const [services, setServices] = useState([]);
  const [activeKey, setActiveKey] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | ready | error

  useEffect(() => {
    let cancelled = false;
    fetchServices()
      .then((data) => {
        if (cancelled) return;
        setServices(data);
        setActiveKey(data[0]?.key ?? null);
        setStatus('ready');

        // Initialize GSAP animations after data loads
        initAnimations();
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const active = services.find((s) => s.key === activeKey);

  // Initialize GSAP animations
  useEffect(() => {
    if (status === 'ready') {
      initAnimations();
    }
  }, [status]);

  const initAnimations = () => {
    // Reset any existing ScrollTrigger instances
    ScrollTrigger.getAll().forEach(t => t.kill());

    // Animate service panels
    gsap.utils.toArray('.service-panel').forEach((panel, index) => {
      gsap.from(panel, {
        scrollTrigger: {
          trigger: panel,
          start: 'top bottom-=100',
          toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.2
      });
    });

    // Animate service bullets
    gsap.utils.toArray('.service-bullets li').forEach((item, index) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top bottom-=100',
          toggleActions: 'play none none reverse'
        },
        x: -30,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.1
      });
    });

    // Animate sidebar tabs
    gsap.utils.toArray('.services-tab').forEach((tab, index) => {
      gsap.from(tab, {
        scrollTrigger: {
          trigger: tab,
          start: 'top bottom-=100',
          toggleActions: 'play none none reverse'
        },
        x: -50,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.1
      });
    });

    // Animate divider
    gsap.from('.services-divider span', {
      scrollTrigger: {
        trigger: '.services-divider',
        start: 'top bottom-=100',
        toggleActions: 'play none none reverse'
      },
      width: 0,
      duration: 1.2,
      stagger: 0.2
    });
  };

  return (
    <section className="services" id="services">
      {/* Smooth scroll container */}
      <div className="smooth-scroll-content">
        <div className="services-inner">
          <div className="services-sidebar">
            <h2>What We Do</h2>

            {status === 'error' && (
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
                Couldn't load services right now. Please check back shortly.
              </p>
            )}

            <div className="services-tabs">
              {services.map((s) => (
                <button
                  key={s.key}
                  className={`services-tab ${s.key === activeKey ? 'active' : ''}`}
                  onClick={() => setActiveKey(s.key)}
                >
                  <span className="tab-icon">
                    <ServiceIcon name={s.icon} />
                  </span>
                  {s.tabLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="services-content">
            {active && (
              <div className="service-panel active" key={active.key}>
                <h3>{active.heading}</h3>
                <div className="accent-line" />
                {active.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <ul className="service-bullets">
                  {active.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="services-divider">
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
}