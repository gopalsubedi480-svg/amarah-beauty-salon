import HowItWorks from '../sections/HowItWorks.jsx';

const reasons = [
  {
    title: 'why1Title',
    description: 'why1Desc',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  },
  {
    title: 'why2Title',
    description: 'why2Desc',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    title: 'why3Title',
    description: 'why3Desc',
    icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
  },
  {
    title: 'why4Title',
    description: 'why4Desc',
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
];

export default function WhyChooseAmarah({ t }) {
  return (
    <section id="why-amarah" className="py-16 sm:py-24 bg-luxuryDark text-white relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-champagne/60 to-transparent" />
      <div className="pointer-events-none absolute -bottom-32 -end-32 w-96 h-96 rounded-full bg-burgundy/25 blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-champagne bg-white/10 px-4 py-1.5 rounded-full mb-3 border border-champagne/30">{t.whyEyebrow}</span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">{t.whyHeading}</h2>
          <p className="text-sm sm:text-base text-softpink/85 leading-relaxed">{t.whySubheading}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {reasons.map(({ title, description, icon }) => (
            <div key={title} className="bg-white/5 backdrop-blur-sm border border-champagne/25 rounded-2xl p-6 hover:border-champagne/60 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-champagne/15 text-champagne flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
              </div>
              <h3 className="font-display text-xl font-bold text-champagneLight mb-2">{t[title]}</h3>
              <p className="text-sm text-softpink/80 leading-relaxed">{t[description]}</p>
            </div>
          ))}
        </div>

        <HowItWorks t={t} />
      </div>
    </section>
  );
}
