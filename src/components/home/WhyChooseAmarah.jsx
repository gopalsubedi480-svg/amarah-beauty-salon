import HowItWorks from "../sections/HowItWorks.jsx";

const reasons = [
  {
    title: "why1Title",
    description: "why1Desc",
  },
  {
    title: "why2Title",
    description: "why2Desc",
  },
  {
    title: "why3Title",
    description: "why3Desc",
  },
  {
    title: "why4Title",
    description: "why4Desc",
  },
];

export default function WhyChooseAmarah({ t }) {
  return (
    <section
      id="why-amarah"
      className="py-16 sm:py-24 bg-luxuryDark text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
            {t.whyHeading}
          </h2>
          <p className="text-sm sm:text-base text-softpink/85 leading-relaxed">
            {t.whySubheading}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {reasons.map(({ title, description }) => (
            <div
              key={title}
              className="bg-white/5 backdrop-blur-sm border border-champagne/25 rounded-2xl p-6"
            >
              <h3 className="font-display text-xl font-bold text-champagneLight mb-2">
                {t[title]}
              </h3>
              <p className="text-sm text-softpink/80 leading-relaxed">
                {t[description]}
              </p>
            </div>
          ))}
        </div>

        <HowItWorks t={t} />
      </div>
    </section>
  );
}
