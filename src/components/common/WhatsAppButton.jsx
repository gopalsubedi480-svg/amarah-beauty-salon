import { useLanguage } from '../../context/LanguageContext.jsx';
import { WhatsappIcon } from '../sections/Contact.jsx';

export default function WhatsAppButton() {
  const { t } = useLanguage();
  return (
    <a
      href="https://wa.me/971501172954?text=Hello%20Amarah%20Beauty%20Salon!%20I%20would%20like%20to%20book%20a%20home%20beauty%20appointment."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Amarah Beauty Salon on WhatsApp"
      className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 px-4 py-3.5 sm:px-5 sm:py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-2xl hover:scale-105 transition-all border-2 border-white"
    >
      <WhatsappIcon className="w-6 h-6 fill-current shrink-0" />
      <span className="hidden sm:inline">{t.floatingWaLabel}</span>
    </a>
  );
}
