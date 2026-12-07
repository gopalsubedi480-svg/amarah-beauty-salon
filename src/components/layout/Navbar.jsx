import { useState } from 'react';
import SalonMark from '../common/SalonMark.jsx';
import MobileMenu from './MobileMenu.jsx';

export default function Navbar({ language, t, onToggleLanguage, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const links = [
    ['#home', 'navHome', 'home'],
    ['#services', 'navServices', 'services'],
    ['#why-amarah', 'navWhyUs', 'why-amarah'],
    ['#how-it-works', 'navHowItWorks', 'how-it-works'],
    ['#booking', 'navBook', 'booking'],
    ['#contact', 'navContact', 'contact'],
  ];

  function navigate(section) {
    onNavigate('home', section === 'home' ? undefined : section);
    setMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-champagne/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" onClick={() => navigate('home')} className="flex items-center gap-3 group focus:outline-none" aria-label="Amarah Beauty Salon Home">
            <SalonMark />
            <div className="flex flex-col">
              <span className="font-display text-2xl sm:text-[1.65rem] font-bold leading-none tracking-tight text-burgundy">{t.brandName}</span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-deepwine/80 font-semibold mt-0.5">{t.brandSub}</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3D1B2A]" aria-label="Primary Navigation">
            {links.map(([href, key, section]) => (
              <a key={section} href={href} onClick={() => navigate(section)} className="hover:text-burgundy transition-colors py-2">
                {t[key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              id="langToggleBtn"
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border border-champagne/80 bg-softpink/60 text-burgundy hover:bg-burgundy hover:text-white transition-all shadow-sm cursor-pointer"
              aria-label="Switch Language"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18 14.5 14.5 0 010-18z" />
              </svg>
              <span id="langToggleLabel">{t.langSwitchLabel}</span>
            </button>

            <a href="#booking" onClick={() => navigate('booking')} className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-burgundy to-deepwine hover:from-deepwine hover:to-burgundy shadow-md hover:shadow-lg transition-all border border-champagne/40">
              <span>{t.navBookNow}</span>
            </a>

            <button
              id="mobileMenuBtn"
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="lg:hidden p-2.5 rounded-xl text-burgundy hover:bg-softpink/70 focus:outline-none transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobileMenuDrawer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen
                ? <svg id="menuIconClose" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                : <svg id="menuIconOpen" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>}
            </button>
          </div>
        </div>
      </div>
      <MobileMenu
        t={t}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={onNavigate}
      />
    </header>
  );
}
