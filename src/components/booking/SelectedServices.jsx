import { useLanguage } from '../../context/LanguageContext.jsx';
import { formatServicePriceBadge } from '../../utils/priceCalculator.js';

export default function SelectedServices({ services }) {
  const { language, t } = useLanguage();

  return (
    <div id="modalSelectedServicesList" className="space-y-1.5 mb-3">
      {services.map((service) => (
        <div
          key={service.id}
          className="flex items-center justify-between gap-2 text-xs sm:text-sm bg-white px-3 py-2 rounded-xl border border-softpink"
        >
          <span className="font-semibold text-deepwine">{service.name[language]}</span>
          <span className="font-bold text-burgundy shrink-0">{formatServicePriceBadge(service, language, t)}</span>
        </div>
      ))}
    </div>
  );
}
