import Hero from './components/Hero.jsx';
import { Navbar } from './components/Nav.jsx';
import CircularGalleryDemo from './components/gallery/first';
import ServicesPage from './components/services-page/Services';
import Contact from './components/Contact';
import Footer from './components/footer/Footer';
import { LanguageProvider } from './LanguageContext';
import Lenis from 'lenis';

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4x9x
  direction: 'vertical', // vertical, horizontal
  gestureDirection: 'vertical', // vertical, horizontal
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false, // iOS
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

export default function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <Hero />
      <CircularGalleryDemo />
      <ServicesPage />
      <Contact />
      <Footer />
    </LanguageProvider>
  );
}

