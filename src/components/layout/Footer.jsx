import SalonMark from '../common/SalonMark.jsx';

export default function Footer({ t, onToggleLanguage, onNavigate, onFilterCategory }) {
  const links = [
    ['#home', 'navHome', 'home'],
    ['#services', 'navServices', 'services'],
    ['#why-amarah', 'navWhyUs', 'why-amarah'],
    ['#booking', 'navBook', 'booking'],
  ];
  const categories = [
    ['hair', 'catHair'],
    ['packages', 'catPackages'],
    ['waxing', 'catWaxing'],
    ['nails', 'catNails'],
    ['spa', 'catSpa'],
  ];

  function navigate(section) {
    onNavigate('home', section === 'home' ? undefined : section);
  }

  return (
    <footer className="bg-luxuryDark text-white border-t border-champagne/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-champagne/20">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <SalonMark footer />
              <div>
                <span className="font-display text-2xl font-bold text-white block leading-none">{t.brandName}</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-champagne font-semibold">{t.brandSub}</span>
              </div>
            </div>
            <p className="text-sm text-softpink/80 leading-relaxed">{t.footerDesc}</p>
            <div className="pt-1">
              <button type="button" onClick={onToggleLanguage} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-burgundy text-champagneLight border border-champagne/40 transition-colors cursor-pointer">
                <span>{t.footerLangSwitch}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-lg font-bold text-champagne">{t.footerQuickLinks}</h4>
            <ul className="space-y-2 text-sm text-softpink/80">
              {links.map(([href, key, section]) => (
                <li key={section}><a href={href} onClick={() => navigate(section)} className="hover:text-champagne transition-colors">{t[key]}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-lg font-bold text-champagne">{t.footerPopularServices}</h4>
            <ul className="space-y-2 text-sm text-softpink/80">
              {categories.map(([category, key]) => (
                <li key={category}><a href="#services" onClick={() => onFilterCategory(category)} className="hover:text-champagne transition-colors">{t[key]}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-lg font-bold text-champagne">{t.footerContactTitle}</h4>
            <p className="text-sm text-softpink/85">{t.footerRegion}</p>
            <p className="text-sm font-semibold text-champagneLight">
              {t.footerWhatsappLabel}: <a dir="ltr" href="https://wa.me/971501172954" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">+971 50 117 2954</a>
            </p>
            <ul className="space-y-2 text-sm text-softpink/80 pt-2">
              <li><button type="button" onClick={() => onNavigate('privacy')} className="hover:text-champagne underline transition-colors cursor-pointer">{t.privacyLink}</button></li>
              <li><button type="button" onClick={() => onNavigate('terms')} className="hover:text-champagne underline transition-colors cursor-pointer">{t.termsLink}</button></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-softpink/70">
          <p>{t.copyrightText}</p>
          <p>{t.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
