 import { useCallback, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext.jsx';
import { useBooking } from './hooks/useBooking.js';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './components/home/Hero.jsx';
import ServicesSection from './components/services/ServicesSection.jsx';
import WhyChooseAmarah from './components/home/WhyChooseAmarah.jsx';
import BookingSection from './components/booking/BookingSection.jsx';
import BookingDialogs from './components/booking/BookingDialogs.jsx';
import Contact from './components/sections/Contact.jsx';
import LegalDocument from './components/sections/LegalDocument.jsx';
import WhatsAppButton from './components/common/WhatsAppButton.jsx';

function SalonWebsite() {
  const { language, t, toggleLanguage } = useLanguage();
  const booking = useBooking(language, t);
  const [activeDocument, setActiveDocument] = useState(null);

  const navigateToView = useCallback((viewName, sectionId) => {
    if (viewName === 'privacy' || viewName === 'terms') {
      setActiveDocument(viewName);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveDocument(null);
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const filterByCategoryAndScroll = useCallback((categoryId) => {
    navigateToView('home');
    booking.setActiveCategory(categoryId);
    window.setTimeout(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, [booking.setActiveCategory, navigateToView]);

  return (
    <>
      <Navbar
        language={language}
        t={t}
        onToggleLanguage={toggleLanguage}
        onNavigate={navigateToView}
      />
      <main id="mainLandingView" className={activeDocument ? 'hidden' : ''}>
        <Hero t={t} onNavigate={navigateToView} />
        <div className="gold-hairline" />
        <ServicesSection booking={booking} />
        <WhyChooseAmarah t={t} />
        <BookingSection booking={booking} />
        <Contact t={t} />
      </main>
      <BookingDialogs booking={booking} />
      <LegalDocument activeDocument={activeDocument} onNavigate={navigateToView} />
      <Footer
        t={t}
        onToggleLanguage={toggleLanguage}
        onNavigate={navigateToView}
        onFilterCategory={filterByCategoryAndScroll}
      />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SalonWebsite />
    </LanguageProvider>
  );
}
