export default function Contact({ t }) {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1C0811] rounded-3xl px-6 py-12 sm:px-12 sm:py-14 lg:px-16 border border-[#3A202A]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* Contact Content */}
            <div className="max-w-2xl text-center lg:text-left">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-champagne mb-4">
                {t.contactEyebrow}
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                {t.contactHeading}
              </h2>

              <p className="text-sm sm:text-base text-[#D8C5CC] leading-relaxed max-w-xl mx-auto lg:mx-0">
                {t.contactSubheading}
              </p>
            </div>

            {/* Contact Action */}
            <div className="flex flex-col items-center lg:items-end gap-5 shrink-0 w-full lg:w-auto">

              <a
                href="https://wa.me/971501172954?text=Hello%20Amarah%20Beauty%20Salon!%20I%20would%20like%20to%20inquire%20about%20your%20home%20beauty%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full bg-[#25D366] text-white font-semibold text-sm sm:text-base hover:bg-[#20BD5A] transition-colors duration-200"
              >
                <WhatsappIcon />
                <span>{t.contactWhatsappCta}</span>
              </a>

              <div className="text-center lg:text-right">
                <p className="text-xs uppercase tracking-wider text-[#BCA5AE] mb-2">
                  {t.contactPhoneLabel}
                </p>

                <a
                  href="tel:+971501172954"
                  dir="ltr"
                  className="text-base font-semibold text-champagneLight hover:text-white transition-colors"
                >
                  +971 50 117 2954
                </a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatsappIcon({ className = 'w-5 h-5 fill-current' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
    </svg>
  );
}
