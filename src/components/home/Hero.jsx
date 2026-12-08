import TrustFeatures from "./TrustFeatures.jsx";

export default function Hero({ t, onNavigate }) {
  return (
    <section id="home" className="bg-cream overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
          {/* LEFT: Hero Content */}
          <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-14 xl:px-20 py-16 sm:py-20 lg:py-16">
            {/* Brand Label */}
            <div className="flex items-center gap-3 mb-8">
              <span className="w-9 h-px bg-champagne" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-burgundy font-semibold">
                AMARAH BEAUTY SALON
              </span>
            </div>

            {/* Eyebrow */}
            <p className="text-xs uppercase tracking-[0.18em] text-[#9B7582] mb-4">
              {t.heroCardTag}
            </p>

            {/* Main Heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-normal text-deepwine leading-[1.08] tracking-tight mb-6">
              {t.heroTitle}
            </h1>

            {/* Description */}
            <p className="max-w-lg text-[#654B55] text-sm sm:text-base leading-7 sm:leading-8 mb-8">
              {t.heroSubtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-5 mb-12">
              <a
                href="#booking"
                onClick={() => onNavigate("home", "booking")}
                className="inline-flex items-center justify-center bg-burgundy text-white px-7 py-3.5 text-sm font-medium hover:bg-deepwine transition-colors duration-200"
              >
                {t.heroPrimaryCta}
              </a>

              <a
                href="#services"
                onClick={() => onNavigate("home", "services")}
                className="text-sm font-medium text-deepwine border-b border-champagne pb-1.5 hover:text-burgundy hover:border-burgundy transition-colors duration-200"
              >
                {t.heroSecondaryCta}
              </a>
            </div>

            {/* Trust Features */}
            <div className="mt-6 border-t border-[#E4D6D0] pt-5 sm:pt-6">
              <TrustFeatures t={t} />
            </div>
          </div>

          {/* RIGHT: Hero Image */}
          <div className="relative min-h-[380px] sm:min-h-[480px] lg:min-h-[620px]">
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=85"
              alt="Professional beauty and hairstyling at Amarah Beauty Salon"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src =
                  "https://placehold.co/1200x1000/850B3D/FFF9F5?text=Amarah+Beauty+Salon";
              }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Image Caption */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-6 sm:px-10 py-7 sm:py-9">
              <div className="flex items-end justify-between gap-4 text-white">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/80 mb-2">
                    {t.heroCardTag || "SIGNATURE HOME PACKAGES"}
                  </p>

                  <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-normal leading-tight">
                    {t.heroCardTitle || "Kera Magic & Hair Specials"}
                  </h2>

                  <p className="text-xs sm:text-sm text-white/85 mt-2">
                    {t.heroCardSub ||
                      "Starting from AED 50 • Direct WhatsApp App Booking"}
                  </p>
                </div>

                <a
                  href="#services"
                  onClick={() => onNavigate("home", "services")}
                  className="shrink-0 text-xs sm:text-sm text-white border-b border-white/70 pb-1.5 hover:text-champagne hover:border-champagne transition-colors"
                >
                  {t.heroCardBtn || "View Prices"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
