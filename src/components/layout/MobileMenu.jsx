export default function MobileMenu({ t, isOpen, onClose, onNavigate }) {
  const links = [
    ['#home', 'navHome', 'home'],
    ['#services', 'navServices', 'services'],
    ['#why-amarah', 'navWhyUs', 'why-amarah'],
    ['#how-it-works', 'navHowItWorks', 'how-it-works'],
    ['#booking', 'navBook', 'booking'],
    ['#contact', 'navContact', 'contact'],
  ];

  return (
    <div id="mobileMenuDrawer" className={`${isOpen ? '' : 'hidden'} lg:hidden bg-white border-t border-champagne/30 px-4 pt-3 pb-6 shadow-xl`}>
      <nav className="flex flex-col space-y-1.5 text-base font-medium text-[#3D1B2A]">
        {links.map(([href, key, section]) => (
          <a
            key={section}
            href={href}
            onClick={() => {
              onClose();
              onNavigate('home', section === 'home' ? undefined : section);
            }}
            className="px-4 py-3 rounded-xl hover:bg-softpink/60 hover:text-burgundy transition-colors"
          >
            {t[key]}
          </a>
        ))}
      </nav>
      <div className="mt-4 pt-4 border-t border-softpink flex flex-col gap-2.5">
        <a
          href="#booking"
          onClick={() => {
            onClose();
            onNavigate('home', 'booking');
          }}
          className="w-full text-center py-3 rounded-full font-semibold text-white bg-gradient-to-r from-burgundy to-deepwine shadow-md"
        >
          {t.heroPrimaryCta}
        </a>
        <a
          href="https://wa.me/971501172954"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center py-2.5 rounded-full font-semibold text-burgundy bg-softpink/80 border border-champagne/50"
        >
          {t.mobileWhatsappCta}: <span dir="ltr">+971 50 117 2954</span>
        </a>
      </div>
    </div>
  );
}
