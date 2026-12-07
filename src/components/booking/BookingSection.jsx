import { useLanguage } from '../../context/LanguageContext.jsx';
import BookingForm from './BookingForm.jsx';
import BookingSummary from './BookingSummary.jsx';

export default function BookingSection({ booking }) {
  const { t } = useLanguage();

  return (
    <section id="booking" className="py-16 sm:py-24 bg-gradient-to-b from-cream via-softpink/40 to-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-burgundy bg-softpink px-4 py-1.5 rounded-full mb-3">{t.bookingEyebrow}</span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-deepwine mb-4">{t.bookingHeading}</h2>
          <p className="text-sm sm:text-base text-[#563041]">{t.bookingSubheading}</p>
        </div>

        {booking.confirmationVisible && (
          <div id="bookingConfirmationPanel" className="mb-10 bg-white border-2 border-champagne rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-900 mb-2">{t.statusAwaitingBadge}</span>
                  <h3 className="font-display text-2xl font-bold text-deepwine mb-1.5">{t.confirmTitle}</h3>
                  <p className="text-sm sm:text-base text-[#4E2A3A] leading-relaxed">{t.confirmBody}</p>
                </div>
              </div>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full md:w-auto shrink-0">
                <a id="reopenWhatsappLink" href={booking.preparedUrl} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-bold shadow-md transition-colors">
                  <span>{t.openWhatsappAgainBtn}</span>
                </a>
                <button type="button" onClick={booking.copyPreparedMessage} className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-softpink hover:bg-burgundy hover:text-white text-burgundy text-sm font-semibold transition-colors cursor-pointer">
                  <span id="copyMsgBtnLabel">{booking.copyComplete ? t.copiedMessageBtn : t.copyMessageBtn}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <BookingForm booking={booking} />
          <BookingSummary services={booking.selectedServices} form={booking.form} />
        </div>
      </div>
    </section>
  );
}
