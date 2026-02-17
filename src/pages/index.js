import SEOHead from '../components/SEOHead';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Blog from '../components/Blog';
import Testimonials from '../components/Testimonials';
import AboutMe from '../components/AboutMe';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';

export default function Home() {
  return (
    <>
      <SEOHead
        title="Fonoaudióloga en Valparaíso · Cinthya López Suazo"
        description="Fonoaudióloga en Valparaíso. Evaluación y terapia del lenguaje infantil, habla, estimulación temprana, adultos mayores y limpieza de oído. Atención presencial y online. Agenda por WhatsApp."
      />

      {/* Skip to main content - accessibility */}
      <a href="#inicio" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-teal-600 text-white px-4 py-2 rounded-lg z-50">
        Ir al contenido principal
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Services />
        <Blog />
        <Testimonials />
        <AboutMe />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
