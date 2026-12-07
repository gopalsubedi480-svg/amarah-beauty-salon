import { useLanguage } from '../../context/LanguageContext.jsx';
import { salonConfig } from '../../data/services.js';
import { createWhatsappUrl } from '../../utils/whatsapp.js';
import { WhatsappIcon } from '../sections/Contact.jsx';

const inquiryUrl = createWhatsappUrl(
  'Hello Amarah Beauty Salon! I would like to inquire about your home beauty services.',
);

export default function MessagingCard() {
  const { t } = useLanguage();

  return (
    <aside
      aria-labelledby="bookingMessagingHeading"
      className="lg:col-span-5 lg:sticky lg:top-24 flex min-h-[508px] flex-col rounded-[1.75rem] border border-champagne/40 bg-deepwine p-6 text-white shadow-2xl md:min-h-[492px] lg:min-h-[528px] sm:p-8 xl:min-h-[512px]"
    >
      <div className="flex items-center justify-between border-b border-champagne/25 pb-4 mb-5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne">{t.messagingEyebrow}</span>
          <h3 id="bookingMessagingHeading" className="font-display text-2xl font-bold text-white">{t.messagingHeading}</h3>
        </div>
        <div className="w-10 h-10 rounded-full bg-champagne/15 border border-champagne/40 flex items-center justify-center text-champagne shrink-0">
          <WhatsappIcon className="w-5 h-5 fill-current" />
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-champagne/15 border border-champagne/40 flex items-center justify-center text-champagne mb-5">
          <WhatsappIcon className="w-8 h-8 fill-current" />
        </div>
        <p className="text-sm text-softpink/90 leading-relaxed">{t.messagingQuestion}</p>
        <p className="text-sm text-softpink/90 leading-relaxed mt-2">{t.messagingBody}</p>
        <p className="mt-5 text-sm font-semibold text-champagneLight">
          {t.messagingPhoneLabel}: <span dir="ltr">{salonConfig.displayPhone}</span>
        </p>
        <a
          href={inquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#1EBE5D]"
        >
          <WhatsappIcon />
          <span>{t.messagingCta}</span>
        </a>
      </div>
    </aside>
  );
}
