import { useLanguage } from '../../context/LanguageContext.jsx';

export default function LegalDocument({ activeDocument, onNavigate }) {
  const { t } = useLanguage();
  const content = activeDocument === 'terms' ? t.termsHtml : t.privacyHtml;

  return (
    <section id="legalDocumentView" className={`${activeDocument ? '' : 'hidden'} py-16 sm:py-24 bg-cream min-h-[70vh]`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button type="button" onClick={() => onNavigate('home')} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-burgundy font-semibold text-sm border border-champagne/60 shadow-sm hover:bg-softpink transition-colors mb-8 cursor-pointer">
          <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>{t.backToHomeBtn}</span>
        </button>
        <div
          id="legalContentCard"
          className="bg-white rounded-[1.75rem] p-7 sm:p-12 shadow-soft-luxury border border-softpink text-[#3D1B2A]"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </section>
  );
}
