
import TrustFeatures from './TrustFeatures.jsx';

export default function Hero({ t, onNavigate }) {
  return (
    <section id="home" className="bg-cream overflow-hidden">

      <div className="max-w-[1600px] mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">

          {/* LEFT: Editorial text */}
          <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-20 py-20 lg:py-24">

            <div className="flex items-center gap-4 mb-10">
              <span className="w-10 h-px bg-champagne" />
              <span className="text-xs uppercase tracking-[0.3em] text-burgundy font-semibold">
                AMARAH BEAUTY SALON
              </span>
            </div>

            <p className="text-xs uppercase tracking-[0.2em] text-[#9B7582] mb-5">
              {t.heroCardTag}
            </p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] font-normal text-deepwine leading-[1.04] tracking-[-0.04em] mb-8">
              {t.heroTitle}
            </h1>

            <p className="max-w-md text-[#654B55] text-base leading-8 mb-10">
              {t.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-5 mb-14">

              <a
                href="#booking"
                onClick={() => onNavigate('home', 'booking')}
                className="inline-flex items-center justify-center bg-burgundy text-white px-8 py-4 text-sm tracking-wide hover:bg-deepwine transition-colors duration-300"
              >
                {t.heroPrimaryCta}
              </a>

              <a
                href="#services"
                onClick={() => onNavigate('home', 'services')}
                className="text-sm font-semibold text-deepwine border-b border-champagne pb-2 hover:text-burgundy transition-colors"
              >
                {t.heroSecondaryCta}
              </a>

            </div>

            <div className="border-t border-[#E4D6D0] pt-7">
              <TrustFeatures t={t} />
            </div>

          </div>

          {/* RIGHT: Large editorial photograph */}
          <div className="lg:col-span-7 relative min-h-[480px] lg:min-h-[680px]">

            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=90"
              alt="Beauty and hairstyling at Amarah Beauty Salon"
              onError={(event) => {
                event.currentTarget.src =
                  'https://placehold.co/1200x1000/850B3D/FFF9F5?text=Amarah+Beauty+Salon';
              }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Subtle image caption */}
 
{/* Image Caption and View Prices */}
<div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-7 sm:px-12 py-9">

  <div className="flex items-end justify-between gap-5 text-white">

    <div>
      <p className="text-[10px] uppercase tracking-[0.3em] text-white/80 mb-2">
        {t.heroCardTag || 'SIGNATURE HOME PACKAGES'}
      </p>

      <h2 className="font-display text-2xl sm:text-3xl font-normal">
        {t.heroCardTitle || 'Kera Magic & Hair Specials'}
      </h2>

      <p className="text-sm text-white/85 mt-1">
        {t.heroCardSub || 'Starting from AED 50 • Direct WhatsApp App Booking'}
      </p>
    </div>

    <a
      href="#services"
      onClick={() => onNavigate('home', 'services')}
      className="shrink-0 text-sm text-white border-b border-white/80 pb-2 hover:border-champagne hover:text-champagne transition-colors"
    >
      {t.heroCardBtn || 'View Prices'}
    </a>

  </div>
</div>


          </div>

        </div>
      </div>

    </section>
  );
}
