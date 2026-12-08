import { services } from '../../data/services.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { formatServicePriceBadge } from '../../utils/priceCalculator.js';
import { WhatsappIcon } from '../sections/Contact.jsx';

const fieldStyles = {
  main: 'w-full px-4 py-3 rounded-xl bg-cream border border-champagne/60 text-sm text-deepwine focus:outline-none focus:ring-2 focus:ring-burgundy/40 focus:border-burgundy',
  modal: 'w-full px-3.5 py-2.5 rounded-xl bg-cream border border-champagne/60 text-sm text-deepwine focus:outline-none focus:ring-2 focus:ring-burgundy/40 focus:border-burgundy',
};

function ErrorMessage({ children }) {
  return children ? <p className="text-xs text-red-600 font-medium mt-1">{children}</p> : null;
}

export default function BookingForm({ booking, modal = false }) {
  const { language, t } = useLanguage();
  const values = modal ? booking.modalForm : booking.form;
  const size = modal ? 'modal' : 'main';
  const fieldIds = modal
    ? { name: 'modalCustName', phone: 'modalCustPhone', location: 'modalCustLocation', PrefLang: 'modalPrefLang', ApptDate: 'modalApptDate', ApptTime: 'modalApptTime', ApptNotes: 'modalApptNotes' }
    : { name: 'custName', phone: 'custPhone', location: 'custLocation', PrefLang: 'prefLang', ApptDate: 'apptDate', ApptTime: 'apptTime', ApptNotes: 'apptNotes', PrimaryService: 'primaryServiceSelect' };
  const errorIds = modal
    ? { Name: 'modalName', Phone: 'modalPhone', Location: 'modalLocation', Date: 'modalDate', Time: 'modalTime' }
    : { Name: 'custName', Phone: 'custPhone', Location: 'custLocation', PrimaryService: 'primaryService', Date: 'apptDate', Time: 'apptTime' };
  const id = (name) => fieldIds[name] || name;
  const error = (key) => booking.fieldErrors[errorIds[key]];
  const errorKey = (key) => errorIds[key];
  const setValue = (key, value) => booking.updateForm(key, value, modal);
  const translatedServicePrice = (service) => formatServicePriceBadge(service, language, t);

  function inputField({ key, labelKey, type = 'text', placeholder, maxLength, required = true, dir, errorName }) {
    const fieldId = id(key);
    const fieldError = error(errorName);
    return (
      <div>
        <label htmlFor={fieldId} className={`block ${modal ? 'text-xs sm:text-sm mb-1' : 'text-sm mb-1.5'} font-semibold text-deepwine`}>
          <span>{t[labelKey]}</span>{required && <> <span className="text-burgundy">*</span></>}
        </label>
        <input
          id={fieldId}
          name={!modal ? fieldIds[key] : undefined}
          type={type}
          value={values[key]}
          onChange={(event) => {
            setValue(key, event.target.value);
            booking.clearError(errorKey(errorName));
          }}
          required={required}
          maxLength={maxLength}
          placeholder={placeholder ? t[placeholder] : undefined}
          dir={dir}
          className={`${fieldStyles[size]} ${dir === 'ltr' ? 'text-start' : ''}`}
          aria-invalid={Boolean(fieldError)}
        />
        <ErrorMessage>{fieldError}</ErrorMessage>
      </div>
    );
  }

  const gridGap = modal ? 'gap-4' : 'gap-5';

  return (
    <form
      id={modal ? 'modalAppointmentForm' : 'appointmentForm'}
      noValidate
      onSubmit={modal ? booking.submitModalForm : booking.submitMainForm}
      className={modal ? 'space-y-4' : 'lg:col-span-7 bg-white rounded-[1.75rem] p-6 sm:p-8 shadow-soft-luxury border border-softpink space-y-6'}
    >
      {!modal && (
        <div className="border-b border-softpink pb-4">
          <h3 className="font-display text-2xl font-bold text-deepwine">{t.formSectionCustomer}</h3>
        </div>
      )}

      <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridGap}`}>
        {inputField({ key: 'name', labelKey: 'labelFullName', placeholder: 'placeholderFullName', maxLength: 80, errorName: 'Name' })}
        {inputField({ key: 'phone', labelKey: 'labelPhone', type: 'tel', placeholder: 'placeholderPhone', maxLength: 25, dir: 'ltr', errorName: 'Phone' })}
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridGap}`}>
        {inputField({ key: 'location', labelKey: 'labelLocation', placeholder: 'placeholderLocation', maxLength: 120, errorName: 'Location' })}
        <div>
          <label htmlFor={id('PrefLang')} className={`block ${modal ? 'text-xs sm:text-sm mb-1' : 'text-sm mb-1.5'} font-semibold text-deepwine`}>{t.labelPrefLang}</label>
          <select
            id={id('PrefLang')}
            name={modal ? undefined : 'prefLang'}
            value={values.preferredLanguage}
            onChange={(event) => setValue('preferredLanguage', event.target.value)}
            className={fieldStyles[size]}
          >
            <option value="English">English</option>
            <option value="العربية (Arabic)">العربية (Arabic)</option>
          </select>
        </div>
      </div>

      {!modal && (
        <>
          <div className="border-b border-softpink pb-4 pt-2">
            <h3 className="font-display text-2xl font-bold text-deepwine">{t.formSectionService}</h3>
          </div>
          <div>
            <label htmlFor="primaryServiceSelect" className="block text-sm font-semibold text-deepwine mb-1.5">
              <span>{t.labelPrimaryService}</span> <span className="text-burgundy">*</span>
            </label>
            <select
              id="primaryServiceSelect"
              name="primaryService"
              required
              value={booking.primaryServiceId}
              onChange={(event) => {
                booking.updatePrimaryService(event.target.value);
                booking.clearError('primaryService');
              }}
              className={fieldStyles.main}
            >
              <option value="">{t.selectServicePlaceholder}</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name[language]} — {translatedServicePrice(service)}
                </option>
              ))}
            </select>
            <ErrorMessage>{booking.fieldErrors.primaryService}</ErrorMessage>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-deepwine">{t.labelAdditionalServices}</label>
              {booking.extraServiceIds.filter((serviceId) => serviceId !== booking.primaryServiceId).length > 0 && (
                <button id="clearExtrasBtn" type="button" onClick={booking.clearAdditionalServices} className="text-xs font-semibold text-burgundy hover:underline cursor-pointer">
                  {t.clearExtrasBtn}
                </button>
              )}
            </div>
            <div id="additionalServicesContainer" className="max-h-52 overflow-y-auto p-3 rounded-2xl bg-cream border border-champagne/50 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {services.map((service) => (
                <label key={service.id} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-softpink hover:border-burgundy/40 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    name="extraServices"
                    value={service.id}
                    checked={booking.extraServiceIds.includes(service.id)}
                    onChange={() => booking.toggleExtraService(service.id)}
                    className="mt-0.5 w-4 h-4 rounded text-burgundy border-champagne focus:ring-burgundy"
                  />
                  <span className="text-xs leading-snug">
                    <span className="font-semibold text-deepwine block">{service.name[language]}</span>
                    <span className="text-[11px] font-bold text-burgundy">{translatedServicePrice(service)}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}

      <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridGap}`}>
        <div>
          <label htmlFor={id('ApptDate')} className={`block ${modal ? 'text-xs sm:text-sm mb-1' : 'text-sm mb-1.5'} font-semibold text-deepwine`}>
            <span>{t.labelDate}</span> <span className="text-burgundy">*</span>
          </label>
          <input
            id={id('ApptDate')}
            name={modal ? undefined : 'apptDate'}
            type="date"
            required
            min={booking.dateMin}
            value={values.date}
            onChange={(event) => {
              setValue('date', event.target.value);
              booking.clearError(errorKey('Date'));
            }}
            className={fieldStyles[size]}
          />
          <ErrorMessage>{error('Date')}</ErrorMessage>
        </div>
        <div>
          <label htmlFor={id('ApptTime')} className={`block ${modal ? 'text-xs sm:text-sm mb-1' : 'text-sm mb-1.5'} font-semibold text-deepwine`}>
            <span>{t.labelTime}</span> <span className="text-burgundy">*</span>
          </label>
          <select
            id={id('ApptTime')}
            name={modal ? undefined : 'apptTime'}
            required
            value={values.time}
            onChange={(event) => {
              setValue('time', event.target.value);
              booking.clearError(errorKey('Time'));
            }}
            className={fieldStyles[size]}
          >
            <option value="">{t.selectTimePlaceholder}</option>
            {t.timeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
          </select>
          <ErrorMessage>{error('Time')}</ErrorMessage>
        </div>
      </div>

      <div>
        <label htmlFor={id('ApptNotes')} className={`block ${modal ? 'text-xs sm:text-sm mb-1' : 'text-sm mb-1.5'} font-semibold text-deepwine`}>{t.labelNotes}</label>
        <textarea
          id={id('ApptNotes')}
          name={modal ? undefined : 'apptNotes'}
          rows={modal ? 2 : 3}
          maxLength={400}
          value={values.notes}
          onChange={(event) => setValue('notes', event.target.value)}
          placeholder={t.placeholderNotes}
          className={fieldStyles[size]}
        />
      </div>

      {!modal && (
        <>
          <p className="text-xs text-[#6B4255] leading-relaxed">{t.bookingPrivacyNotice}</p>
          <button type="submit" className="w-full py-4 px-6 rounded-full text-base font-bold text-white bg-gradient-to-r from-burgundy via-deepwine to-burgundy hover:opacity-95 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 border border-champagne/50 cursor-pointer">
            <WhatsappIcon />
            <span>{t.submitBookingBtn}</span>
          </button>
        </>
      )}
      {modal && (
        <button type="submit" className="w-full py-3.5 px-6 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-burgundy via-deepwine to-burgundy hover:opacity-95 shadow-lg transition-all flex items-center justify-center gap-2.5 border border-champagne/50 cursor-pointer">
          <WhatsappIcon />
          <span>{t.modalSubmitBookingBtn}</span>
        </button>
      )}
    </form>
  );
}
