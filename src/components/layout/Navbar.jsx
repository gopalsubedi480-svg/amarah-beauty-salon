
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
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-[#E9DED8]">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">

        <div className="flex items-center justify-between h-[76px]">

          {/* BRAND */}
          <a
            href="#home"
            onClick={() => navigate('home')}
            className="flex items-center gap-3 shrink-0"
            aria-label="Amarah Beauty Salon Home"
          >
            <SalonMark />

            <div className="flex flex-col">
              <span className="font-display text-[1.65rem] font-semibold leading-none tracking-tight text-deepwine">
                {t.brandName}
              </span>

              <span className="text-[9px] uppercase tracking-[0.24em] text-[#92717D] mt-1">
                {t.brandSub}
              </span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] font-medium text-[#563B46]"
            aria-label="Primary Navigation"
          >
            {links.map(([href, key, section]) => (
              <a
                key={section}
                href={href}
                onClick={() => navigate(section)}
                className="relative py-2 transition-colors duration-200 hover:text-burgundy
                  after:absolute after:bottom-0 after:start-0 after:w-0
                  after:h-px after:bg-champagne
                  after:transition-all after:duration-300
                  hover:after:w-full"
              >
                {t[key]}
              </a>
            ))}
          </nav>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3">

            {/* LANGUAGE */}
            <button
              id="langToggleBtn"
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#654B55] hover:text-burgundy transition-colors"
              aria-label="Switch Language"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" d="M3.5 12h17M12 3a14 14 0 010 18 14 14 0 010-18z" />
              </svg>

              <span id="langToggleLabel">{t.langSwitchLabel}</span>
            </button>

            {/* BOOKING CTA */}
            <a
              href="#booking"
              onClick={() => navigate('booking')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-3 bg-burgundy text-white text-[12px] font-semibold tracking-wide hover:bg-deepwine transition-colors duration-300"
            >
              {t.navBookNow}
            </a>

            {/* MOBILE MENU BUTTON */}
            <button
              id="mobileMenuBtn"
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="lg:hidden p-2 text-burgundy hover:bg-softpink/60 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobileMenuDrawer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>

          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <MobileMenu
        t={t}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={onNavigate}
      />
    </header>
  );
}
