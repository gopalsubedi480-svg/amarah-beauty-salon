import TrustFeatures from './TrustFeatures.jsx';

export default function Hero({ t, onNavigate }) {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-softpink/75 via-cream to-cream pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="pointer-events-none absolute -top-24 -end-24 w-96 h-96 rounded-full bg-champagne/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -start-24 w-80 h-80 rounded-full bg-burgundy/5 blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-start">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-deepwine leading-[1.14] tracking-tight mb-5">{t.heroTitle}</h1>
            <p className="text-base sm:text-lg text-[#4E2A3A] leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">{t.heroSubtitle}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a href="#booking" onClick={() => onNavigate('home', 'booking')} className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold text-white bg-gradient-to-r from-burgundy to-deepwine hover:from-deepwine hover:to-burgundy shadow-lg hover:shadow-xl transition-all border border-champagne/50">
                <span>{t.heroPrimaryCta}</span>
              </a>
              <a href="#services" onClick={() => onNavigate('home', 'services')} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-burgundy bg-white hover:bg-softpink/60 border border-burgundy/25 shadow-sm transition-all">
                {t.heroSecondaryCta}
              </a>
            </div>
            <TrustFeatures t={t} />
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-3 rounded-[2rem] border border-white bg-gradient-to-tr from-softpink/60 to-transparent -rotate-2 pointer-events-none" />
              <div className="relative rounded-[1.75rem] overflow-hidden shadow-2xl bg-deepwine aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80"
                  alt="Amarah Beauty Salon luxury hairstyling and beauty care"
                  onError={(event) => { event.currentTarget.src = 'https://placehold.co/800x1000/850B3D/FFF9F5?text=Amarah+Beauty+Salon'; }}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxuryDark/85 via-luxuryDark/15 to-transparent" />
                <div className="absolute bottom-5 inset-x-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-champagne/50">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-burgundy">{t.heroCardTag}</p>
                      <p className="font-display text-lg font-bold text-deepwine">{t.heroCardTitle}</p>
                      <p className="text-xs text-[#5B3546]">{t.heroCardSub}</p>
                    </div>
                    <a href="#services" onClick={() => onNavigate('home', 'services')} className="shrink-0 px-3.5 py-2 rounded-xl bg-burgundy text-white text-xs font-bold hover:bg-deepwine transition-colors">
                      {t.heroCardBtn}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
