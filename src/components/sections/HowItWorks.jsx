export default function HowItWorks({ t }) {
  return (
    <div id="how-it-works" className="pt-12 border-t border-champagne/20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">{t.stepsHeading}</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {['1', '2', '3', '4'].map((step) => (
          <div key={step} className="bg-white/5 backdrop-blur-sm border border-champagne/25 rounded-2xl p-6">
            
            <h3 className="font-display text-xl font-bold text-champagneLight mb-2">{t[`step${step}Title`]}</h3>
            <p className="text-xs sm:text-sm text-softpink/80">{t[`step${step}Desc`]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
