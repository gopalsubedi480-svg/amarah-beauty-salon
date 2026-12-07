import { useLanguage } from '../../context/LanguageContext.jsx';
import { formatEstimatedTotal } from '../../utils/priceCalculator.js';
import BookingForm from './BookingForm.jsx';
import BookingSuccessModal from './BookingSuccessModal.jsx';
import SelectedServices from './SelectedServices.jsx';

function BookingModal({ booking }) {
  const { language, t } = useLanguage();
  const estimate = formatEstimatedTotal(booking.cardServices, language, t);

  return (
    <div
      id="bookingPopupModal"
      className={`${booking.isBookingModalOpen ? '' : 'hidden'} fixed inset-0 z-50 overflow-y-auto bg-luxuryDark/75 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalBookingHeading"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-[1.75rem] shadow-2xl border-2 border-champagne/60 overflow-hidden my-auto">
        <div className="bg-gradient-to-r from-burgundy to-deepwine text-white px-6 py-5 flex items-center justify-between border-b border-champagne/30">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">{t.bookingEyebrow}</span>
            <h3 id="modalBookingHeading" className="font-display text-2xl sm:text-3xl font-bold text-white">{t.bookingHeading}</h3>
          </div>
          <button type="button" onClick={booking.closeBookingModal} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer" aria-label="Close popup">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-5 sm:p-7 max-h-[82vh] overflow-y-auto space-y-5">
          <div className="bg-cream rounded-2xl p-4 border border-champagne/50">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-burgundy">{t.summarySelectedLabel}</span>
              <button type="button" onClick={booking.closeBookingModal} className="text-xs font-semibold text-burgundy underline cursor-pointer">{t.modifyServicesBtn}</button>
            </div>
            <SelectedServices services={booking.cardServices} variant="modal" />
            <div className="pt-2.5 border-t border-champagne/40 flex items-baseline justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-deepwine">{t.estimatedTotalLabel}</span>
              <span id="modalEstimatedTotal" className="font-display text-xl sm:text-2xl font-bold text-burgundy">{estimate.total}</span>
            </div>
            <p id="modalTotalNote" className="text-[11px] text-[#5B3546] mt-1">{estimate.note}</p>
          </div>

          {booking.modalConfirmationVisible && (
            <div id="modalConfirmationBanner" className="bg-amber-50 border-2 border-champagne rounded-2xl p-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 mb-1.5">{t.statusAwaitingBadge}</span>
              <p className="font-display text-lg font-bold text-deepwine mb-1">{t.confirmTitle}</p>
              <p className="text-xs sm:text-sm text-[#4E2A3A]">{t.confirmBody}</p>
            </div>
          )}

          <BookingForm booking={booking} modal />
        </div>
      </div>
    </div>
  );
}

export default function BookingDialogs({ booking }) {
  return (
    <>
      <BookingModal booking={booking} />
      <BookingSuccessModal
        isOpen={booking.isReturnModalOpen}
        onDismiss={booking.dismissReturnModal}
        whatsappUrl={booking.preparedUrl}
      />
    </>
  );
}
