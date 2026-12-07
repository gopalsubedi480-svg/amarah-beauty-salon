import { salonConfig } from '../../data/services.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { formatEstimatedTotal } from '../../utils/priceCalculator.js';
import SelectedServices from './SelectedServices.jsx';

export default function BookingSummary({ services, form }) {
  const { language, t } = useLanguage();
  const estimate = formatEstimatedTotal(services, language, t);
  const total = services.length === 0
    ? (language === 'ar' ? `0 ${t.aedPrefix}` : `${t.aedPrefix} 0`)
    : estimate.total;

  return (
    <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-deepwine text-white rounded-[1.75rem] p-6 sm:p-8 shadow-2xl border border-champagne/40">
      <div className="flex items-center justify-between border-b border-champagne/25 pb-4 mb-5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">{t.summaryEyebrow}</span>
          <h3 className="font-display text-2xl font-bold text-white">{t.summaryHeading}</h3>
        </div>
        <div className="w-10 h-10 rounded-full bg-champagne/15 border border-champagne/40 flex items-center justify-center text-champagne font-display font-bold text-lg">AED</div>
      </div>

      <div className="space-y-3 mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-champagneLight/80">{t.summarySelectedLabel}</p>
        <SelectedServices services={services} />
      </div>

      <div className="bg-luxuryDark/75 border border-champagne/35 rounded-2xl p-4 mb-6">
        <div className="flex items-baseline justify-between gap-2 mb-1">
          <span className="text-xs uppercase tracking-wider text-softpink/80 font-semibold">{t.estimatedTotalLabel}</span>
          <span id="summaryTotalDisplay" className="font-display text-2xl sm:text-3xl font-bold text-champagne">{total}</span>
        </div>
        <p id="summaryTotalNote" className="text-xs text-softpink/75 leading-relaxed">{services.length > 0 ? estimate.note : ''}</p>
      </div>

      <div className="space-y-2 text-xs text-softpink/85 border-t border-champagne/20 pt-4 mb-5">
        <div className="flex justify-between gap-2">
          <span className="text-champagneLight/75">{t.summaryDateLabel}</span>
          <span id="summaryDateVal" className="font-semibold">{form.date || '—'}</span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-champagneLight/75">{t.summaryTimeLabel}</span>
          <span id="summaryTimeVal" className="font-semibold">{form.time || '—'}</span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-champagneLight/75">{t.summaryWhatsappLabel}</span>
          <span dir="ltr" className="font-semibold text-champagne">{salonConfig.displayPhone}</span>
        </div>
      </div>

      <div className="bg-white/10 rounded-xl p-3.5 text-xs text-softpink/90 leading-relaxed flex items-start gap-2.5">
        <svg className="w-4 h-4 text-champagne shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>{t.summaryDisclaimer}</span>
      </div>
    </aside>
  );
}
