
import { useLanguage } from '../../context/LanguageContext.jsx';
import BookingForm from './BookingForm.jsx';

export default function BookingSection({ booking }) {
  const { t } = useLanguage();

  return (
    <section
      id="booking"
      className="py-16 sm:py-20 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
         

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#64112F]">
            {t.bookingHeading}
          </h2>
          <br></br>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            {t.bookingSubheading}
          </p>
        </div>

        {booking.confirmationVisible && (
          <div className="max-w-4xl mx-auto mb-8 p-4 sm:p-5 bg-white border border-gray-200 rounded-md">
            {/* Keep your existing confirmation content here if it differs. */}
          </div>
        )}

        <BookingForm booking={booking} />
      </div>
    </section>
  );
}
