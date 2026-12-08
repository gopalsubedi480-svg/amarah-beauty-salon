
import { useLanguage } from '../../context/LanguageContext.jsx';

export default function LegalDocument({ activeDocument, onNavigate }) {
  const { t } = useLanguage();

  const content =
    activeDocument === 'terms' ? t.termsHtml : t.privacyHtml;

  return (
    <section
      id="legalDocumentView"
      className={`${
        activeDocument ? '' : 'hidden'
      } py-12 sm:py-20 bg-[#FAF7F5] min-h-[75vh]`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back Navigation */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B2942] hover:text-[#3D1426] transition-colors mb-8 cursor-pointer"
        >
          <svg
            className="w-4 h-4 rtl:rotate-180"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>

          <span>{t.backToHomeBtn}</span>
        </button>

        {/* Legal Document */}
        <article
          id="legalContentCard"
          className="
            bg-white
            rounded-2xl sm:rounded-3xl
            border border-[#EAE1E4]
            px-6 py-8
            sm:px-10 sm:py-12
            lg:px-14 lg:py-14
            text-[#49333D]
            shadow-sm

            [&_h1]:font-display
            [&_h1]:text-3xl
            [&_h1]:sm:text-4xl
            [&_h1]:font-bold
            [&_h1]:text-[#3D1426]
            [&_h1]:leading-tight
            [&_h1]:mb-8

            [&_h2]:font-display
            [&_h2]:text-xl
            [&_h2]:sm:text-2xl
            [&_h2]:font-bold
            [&_h2]:text-[#531E36]
            [&_h2]:mt-10
            [&_h2]:mb-4

            [&_h3]:text-lg
            [&_h3]:font-bold
            [&_h3]:text-[#531E36]
            [&_h3]:mt-7
            [&_h3]:mb-3

            [&_p]:text-sm
            [&_p]:sm:text-base
            [&_p]:leading-8
            [&_p]:text-[#66535C]
            [&_p]:mb-5

            [&_ul]:list-disc
            [&_ul]:ps-6
            [&_ul]:mb-6
            [&_ul]:space-y-2

            [&_ol]:list-decimal
            [&_ol]:ps-6
            [&_ol]:mb-6
            [&_ol]:space-y-2

            [&_li]:text-sm
            [&_li]:sm:text-base
            [&_li]:leading-7
            [&_li]:text-[#66535C]

            [&_a]:text-[#762D4B]
            [&_a]:font-medium
            [&_a]:underline
            [&_a]:underline-offset-4

            [&_strong]:text-[#3D1426]
            [&_strong]:font-semibold

            [&_hr]:border-[#EAE1E4]
            [&_hr]:my-8
          "
          dangerouslySetInnerHTML={{ __html: content }}
        />

        {/* Bottom Navigation */}
        <div className="flex justify-center mt-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E4D5DB] bg-white text-[#531E36] text-sm font-semibold hover:bg-[#F8F0F3] transition-colors cursor-pointer"
          >
            <svg
              className="w-4 h-4 rtl:rotate-180"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>

            <span>{t.backToHomeBtn}</span>
          </button>
        </div>

      </div>
    </section>
  );
}
