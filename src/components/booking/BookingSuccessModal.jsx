import { useLanguage } from '../../context/LanguageContext.jsx';

export default function BookingSuccessModal({ isOpen, onDismiss, whatsappUrl }) {
  const { t } = useLanguage();
  return (
    <div
      id="returnWhatsappModal"
      className={`${isOpen ? '' : 'hidden'} fixed inset-0 z-50 bg-luxuryDark/80 backdrop-blur-sm p-4 flex items-center justify-center`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="returnModalTitle"
    >
      <div className="w-full max-w-md bg-white rounded-[1.75rem] p-6 sm:p-8 shadow-2xl border-2 border-champagne text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-softpink text-burgundy flex items-center justify-center mx-auto border border-champagne/60">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-900">{t.statusAwaitingBadge}</span>
        <h3 id="returnModalTitle" className="font-display text-2xl sm:text-3xl font-bold text-deepwine">{t.returnPopupTitle}</h3>
        <p className="text-sm sm:text-base text-[#4E2A3A] leading-relaxed">{t.returnPopupBody}</p>
        <div className="flex flex-col gap-2.5 pt-1">
          <a id="returnReopenLink" href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full py-3 px-6 rounded-full text-sm font-bold text-white bg-[#25D366] hover:bg-[#1EBE5D] shadow-md transition-colors">
            <span>{t.openWhatsappAgainBtn}</span>
          </a>
          <button type="button" onClick={onDismiss} className="w-full py-3 px-6 rounded-full text-sm font-bold text-white bg-gradient-to-r from-burgundy to-deepwine hover:opacity-95 shadow-md transition-all cursor-pointer">
            {t.returnPopupBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
