export default function HowItWorks({ t }) {
  return (
    <div id="how-it-works" className="pt-12 border-t border-champagne/20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-champagne">{t.stepsEyebrow}</span>
        <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">{t.stepsHeading}</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {['1', '2', '3', '4'].map((step) => (
          <div key={step} className="relative bg-deepwine/70 border border-champagne/30 rounded-2xl p-6">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-champagne text-luxuryDark font-bold text-sm mb-4">{step}</span>
            <h4 className="font-display text-xl font-bold text-white mb-1.5">{t[`step${step}Title`]}</h4>
            <p className="text-xs sm:text-sm text-softpink/80">{t[`step${step}Desc`]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
