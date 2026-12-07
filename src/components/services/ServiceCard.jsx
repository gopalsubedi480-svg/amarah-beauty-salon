import { useLanguage } from '../../context/LanguageContext.jsx';
import { formatServicePriceBadge } from '../../utils/priceCalculator.js';

export default function ServiceCard({ service, selected, onToggle, onBook }) {
  const { language, t } = useLanguage();
  const name = service.name[language];
  const price = formatServicePriceBadge(service, language, t);
  const borderClass = selected ? 'border-2 border-burgundy ring-2 ring-champagne/60' : 'border border-softpink';
  const buttonClass = selected
    ? 'bg-burgundy text-white border-burgundy shadow-md'
    : 'bg-white text-burgundy hover:bg-softpink/70 border-burgundy/30';
  const badgeClass = service.priceType === 'quote'
    ? 'bg-softpink text-burgundy border border-burgundy/25'
    : 'bg-gradient-to-r from-burgundy to-deepwine text-white border border-champagne/50 shadow-sm';

  return (
    <article className={`service-card bg-white rounded-[1.25rem] overflow-hidden ${borderClass} shadow-soft-luxury flex flex-col justify-between`}>
      <div>
        <div className="relative h-52 bg-softpink/50 overflow-hidden">
          <img
            src={service.image}
            alt={name}
            loading="lazy"
            onError={(event) => { event.currentTarget.src = 'https://placehold.co/600x400/FBE5EC/850B3D?text=Amarah+Beauty'; }}
            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute top-3.5 end-3.5">
            <span className={`inline-block px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold ${badgeClass}`}>{price}</span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <h3 className="font-display text-xl sm:text-[1.35rem] font-bold text-deepwine leading-snug mb-2">{name}</h3>
          <p className="text-xs sm:text-sm text-[#563041] leading-relaxed mb-3">{service.description[language]}</p>
          <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-cream border border-champagne/45">
            <span className="text-xs font-semibold text-[#5B3546]">{t.priceLabelTitle}</span>
            <span className="text-sm font-bold text-burgundy">{price}</span>
          </div>
          {service.includes[language].length > 0 && (
            <div className="mt-3 pt-3 border-t border-softpink">
              <p className="text-[11px] font-bold uppercase tracking-wider text-burgundy/80 mb-1.5">{t.includesLabel}</p>
              <ul className="space-y-1">
                {service.includes[language].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-[#4E2A3A]">
                    <svg className="w-3.5 h-3.5 text-champagne shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={selected}
          className={`flex-1 py-3 px-3.5 rounded-xl text-xs sm:text-sm font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${buttonClass}`}
        >
          <span>{selected ? t.selectedServiceCardBtn : t.selectServiceCardBtn}</span>
        </button>
        <button
          type="button"
          onClick={onBook}
          className="py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold text-burgundy bg-softpink/85 hover:bg-deepwine hover:text-white border border-burgundy/20 transition-all shrink-0 cursor-pointer"
        >
          {t.bookThisServiceBtn}
        </button>
      </div>
    </article>
  );
}
