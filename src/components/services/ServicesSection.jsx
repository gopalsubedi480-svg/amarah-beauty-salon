import { useLanguage } from '../../context/LanguageContext.jsx';
import { calculateEstimatedPricing } from '../../utils/priceCalculator.js';
import ServiceCategories from './ServiceCategories.jsx';
import ServiceCard from './ServiceCard.jsx';
import ServiceSearch from './ServiceSearch.jsx';

export default function ServicesSection({ booking }) {
  const { language, t } = useLanguage();
  const { knownSum, hasStartingPrice, hasQuoteRequired } = calculateEstimatedPricing(booking.cardServices);
  const estimate = knownSum === 0 && hasQuoteRequired
    ? `${t.estimatedTotalLabel}: ${t.contactForPrice}`
    : `${t.estimatedTotalLabel}: ${hasStartingPrice ? `${t.startingFromPrefix} ` : ''}${language === 'ar' ? `${knownSum} ${t.aedPrefix}` : `${t.aedPrefix} ${knownSum}`}${hasQuoteRequired ? ` + ${t.quoteShortBadge}` : ''}`;

  function filterByCategory(category) {
    booking.setActiveCategory(category);
    window.setTimeout(() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }), 0);
  }

  function resetFilters() {
    booking.setActiveCategory('all');
    booking.setSearchQuery('');
  }

  return (
    <section id="services" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-burgundy bg-softpink px-4 py-1.5 rounded-full mb-3">{t.servicesEyebrow}</span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-deepwine mb-4">{t.servicesHeading}</h2>
          <p className="text-sm sm:text-base text-[#563041] leading-relaxed">{t.servicesSubheading}</p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 bg-white p-3.5 rounded-2xl shadow-soft-luxury border border-softpink">
          <ServiceCategories activeCategory={booking.activeCategory} onSelect={booking.setActiveCategory} t={t} />
          <ServiceSearch value={booking.searchQuery} onChange={booking.setSearchQuery} placeholder={t.searchPlaceholder} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs sm:text-sm text-[#5B3546]">
          <p id="servicesCountLabel" className="font-medium">{t.showingCount(booking.filteredServices.length)}</p>
          <p className="inline-flex items-center gap-1.5 font-medium text-burgundy">
            <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
            <span>{t.currencyNote}</span>
          </p>
        </div>

        {booking.filteredServices.length > 0 ? (
          <div id="servicesGrid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {booking.filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                selected={booking.selectedCardServiceIds.includes(service.id)}
                onToggle={() => booking.toggleServiceCard(service.id)}
                onBook={() => booking.selectServiceAndOpenModal(service.id)}
              />
            ))}
          </div>
        ) : (
          <div id="emptyServicesState" className="text-center py-16 bg-white rounded-3xl border border-softpink">
            <p className="font-display text-2xl font-bold text-deepwine mb-2">{t.noServicesTitle}</p>
            <p className="text-sm text-[#5B3546] mb-5">{t.noServicesDesc}</p>
            <button type="button" onClick={resetFilters} className="px-6 py-2.5 rounded-full bg-burgundy text-white text-sm font-semibold hover:bg-deepwine transition-colors">
              {t.resetFiltersBtn}
            </button>
          </div>
        )}

        {booking.cardServices.length > 0 && (
          <div id="selectionFloatingBar" className="sticky bottom-4 z-30 mt-8 bg-deepwine text-white rounded-2xl p-4 sm:px-6 sm:py-4 shadow-2xl border-2 border-champagne flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-start">
              <span id="selectedBadgeCount" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-champagne text-luxuryDark font-bold text-sm shrink-0">{booking.cardServices.length}</span>
              <div>
                <p id="selectedBarTitle" className="font-display text-lg font-bold text-white leading-tight">{t.selectedServicesCountLabel(booking.cardServices.length)}</p>
                <p id="selectedBarEstimate" className="text-xs text-champagneLight font-medium mt-0.5">{estimate}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button type="button" onClick={booking.clearSelectedCards} className="px-4 py-2.5 rounded-full text-xs font-semibold text-softpink hover:text-white border border-champagne/40 transition-colors cursor-pointer">
                {t.clearSelectionBtn}
              </button>
              <button type="button" onClick={booking.openBookingModal} className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-luxuryDark bg-gradient-to-r from-champagne to-champagneLight hover:opacity-95 shadow-lg transition-all cursor-pointer">
                <span>{t.completeBookingModalBtn}</span>
                <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
