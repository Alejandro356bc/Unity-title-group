import Hero from './components/Hero.jsx';
import { Navbar } from './components/Nav.jsx';
import CircularGalleryDemo from './components/gallery/first';
import ServicesPage from './components/services-page/Services';
import Contact from './components/Contact';
import Footer from './components/footer/Footer';
import { LanguageProvider } from './LanguageContext';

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

