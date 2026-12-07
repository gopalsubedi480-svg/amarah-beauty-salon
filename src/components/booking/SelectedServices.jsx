import { useLanguage } from '../../context/LanguageContext.jsx';
import { formatServicePriceBadge } from '../../utils/priceCalculator.js';

export default function SelectedServices({ services, variant = 'summary' }) {
  const { language, t } = useLanguage();
  if (variant === 'summary' && services.length === 0) {
    return <p className="text-xs text-softpink/70 italic">{t.noServiceSelectedYet}</p>;
  }

  return (
    <div id={variant === 'modal' ? 'modalSelectedServicesList' : 'summaryServicesList'} className={variant === 'modal' ? 'space-y-1.5 mb-3' : 'space-y-2.5'}>
      {services.map((service) => (
        <div
          key={service.id}
          className={variant === 'modal'
            ? 'flex items-center justify-between gap-2 text-xs sm:text-sm bg-white px-3 py-2 rounded-xl border border-softpink'
            : 'flex items-start justify-between gap-3 bg-white/10 rounded-xl px-3.5 py-2.5'}
        >
          <span className={variant === 'modal' ? 'font-semibold text-deepwine' : 'text-xs font-medium text-white leading-snug'}>{service.name[language]}</span>
          <span className={variant === 'modal' ? 'font-bold text-burgundy shrink-0' : 'text-xs font-bold text-champagne shrink-0'}>{formatServicePriceBadge(service, language, t)}</span>
        </div>
      ))}
    </div>
  );
}
