
import { services } from '../../data/services.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { formatServicePriceBadge } from '../../utils/priceCalculator.js';
import { WhatsappIcon } from '../sections/Contact.jsx';

const fieldStyles = {
  main: 'w-full px-4 py-3 rounded-md border border-gray-300 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-burgundy transition-colors',
  modal: 'w-full px-3.5 py-2.5 rounded-md border border-gray-300 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-burgundy transition-colors',
};

function ErrorMessage({ children }) {
  return children ? (
    <p className="mt-1 text-xs text-red-600">{children}</p>
  ) : null;
}

export default function BookingForm({ booking, modal = false }) {
  const { language, t } = useLanguage();

  const values = modal ? booking.modalForm : booking.form;
  const size = modal ? 'modal' : 'main';

  const fieldIds = modal
    ? {
        name: 'modalCustName',
        phone: 'modalCustPhone',
        location: 'modalCustLocation',
        PrefLang: 'modalPrefLang',
        ApptDate: 'modalApptDate',
        ApptTime: 'modalApptTime',
        ApptNotes: 'modalApptNotes',
      }
    : {
        name: 'custName',
        phone: 'custPhone',
        location: 'custLocation',
        PrefLang: 'prefLang',
        ApptDate: 'apptDate',
        ApptTime: 'apptTime',
        ApptNotes: 'apptNotes',
        PrimaryService: 'primaryServiceSelect',
      };

  const errorIds = modal
    ? {
        Name: 'modalName',
        Phone: 'modalPhone',
        Location: 'modalLocation',
        Date: 'modalDate',
        Time: 'modalTime',
      }
    : {
        Name: 'custName',
        Phone: 'custPhone',
        Location: 'custLocation',
        PrimaryService: 'primaryService',
        Date: 'apptDate',
        Time: 'apptTime',
      };

  const id = (name) => fieldIds[name] || name;
  const error = (key) => booking.fieldErrors[errorIds[key]];
  const errorKey = (key) => errorIds[key];
  const setValue = (key, value) => booking.updateForm(key, value, modal);

  const translatedServicePrice = (service) =>
    formatServicePriceBadge(service, language, t);

  function inputField({
    key,
    labelKey,
    type = 'text',
    placeholder,
    maxLength,
    required = true,
    dir,
    errorName,
  }) {
    const fieldId = id(key);
    const fieldError = error(errorName);

    return (
      <div>
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-gray-800 mb-1.5"
        >
          {t[labelKey]}
          {required && <span className="text-burgundy ml-1">*</span>}
        </label>

        <input
          id={fieldId}
          name={!modal ? fieldIds[key] : undefined}
          type={type}
          inputMode={key === 'phone' ? 'numeric' : undefined}
          pattern={key === 'phone' ? '[0-9]*' : undefined}
          value={values[key]}
          onChange={(event) => {
            const value =
              key === 'phone'
                ? event.target.value.replace(/\D/g, '')
                : event.target.value;

            setValue(key, value);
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
      className={
        modal
          ? 'space-y-5'
          : 'w-full max-w-4xl mx-auto bg-white border border-gray-200 rounded-lg p-5 sm:p-7 lg:p-9 space-y-7'
      }
    >
      {!modal && (
        <div className="pb-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900">
            {t.formSectionCustomer}
          </h3>
        </div>
      )}

      {/* Customer details */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridGap}`}>
        {inputField({
          key: 'name',
          labelKey: 'labelFullName',
          placeholder: 'placeholderFullName',
          maxLength: 80,
          errorName: 'Name',
        })}

        {inputField({
          key: 'phone',
          labelKey: 'labelPhone',
          type: 'tel',
          placeholder: 'placeholderPhone',
          maxLength: 25,
          dir: 'ltr',
          errorName: 'Phone',
        })}
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridGap}`}>
        {inputField({
          key: 'location',
          labelKey: 'labelLocation',
          placeholder: 'placeholderLocation',
          maxLength: 120,
          errorName: 'Location',
        })}

        <div>
          <label
            htmlFor={id('PrefLang')}
            className="block text-sm font-medium text-gray-800 mb-1.5"
          >
            {t.labelPrefLang}
          </label>

          <select
            id={id('PrefLang')}
            name={modal ? undefined : 'prefLang'}
            value={values.preferredLanguage}
            onChange={(event) =>
              setValue('preferredLanguage', event.target.value)
            }
            className={fieldStyles[size]}
          >
            <option value="English">English</option>
            <option value="العربية (Arabic)">العربية (Arabic)</option>
          </select>
        </div>
      </div>

      {/* Service selection */}
      {!modal && (
        <>
          <div className="pt-2 pb-4 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">
              {t.formSectionService}
            </h3>
          </div>

          <div>
            <label
              htmlFor="primaryServiceSelect"
              className="block text-sm font-medium text-gray-800 mb-1.5"
            >
              {t.labelPrimaryService}
              <span className="text-burgundy ml-1">*</span>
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

            <ErrorMessage>
              {booking.fieldErrors.primaryService}
            </ErrorMessage>
          </div>

          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <label className="text-sm font-medium text-gray-800">
                {t.labelAdditionalServices}
              </label>

              {booking.extraServiceIds.filter(
                (serviceId) => serviceId !== booking.primaryServiceId
              ).length > 0 && (
                <button
                  id="clearExtrasBtn"
                  type="button"
                  onClick={booking.clearAdditionalServices}
                  className="text-xs font-medium text-burgundy hover:underline"
                >
                  {t.clearExtrasBtn}
                </button>
              )}
            </div>

            <div
              id="additionalServicesContainer"
              className="max-h-56 overflow-y-auto border border-gray-200 rounded-md divide-y divide-gray-100"
            >
              {services.map((service) => (
                <label
                  key={service.id}
                  className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    name="extraServices"
                    value={service.id}
                    checked={booking.extraServiceIds.includes(service.id)}
                    onChange={() => booking.toggleExtraService(service.id)}
                    className="w-4 h-4 accent-burgundy"
                  />

                  <span className="flex-1 min-w-0 text-sm text-gray-800">
                    {service.name[language]}
                  </span>

                  <span className="text-xs font-medium text-gray-600">
                    {translatedServicePrice(service)}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Appointment date and time */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridGap}`}>
        <div>
          <label
            htmlFor={id('ApptDate')}
            className="block text-sm font-medium text-gray-800 mb-1.5"
          >
            {t.labelDate}
            <span className="text-burgundy ml-1">*</span>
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
          <label
            htmlFor={id('ApptTime')}
            className="block text-sm font-medium text-gray-800 mb-1.5"
          >
            {t.labelTime}
            <span className="text-burgundy ml-1">*</span>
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

            {t.timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>

          <ErrorMessage>{error('Time')}</ErrorMessage>
        </div>
      </div>

      {/* Additional notes */}
      <div>
        <label
          htmlFor={id('ApptNotes')}
          className="block text-sm font-medium text-gray-800 mb-1.5"
        >
          {t.labelNotes}
        </label>

        <textarea
          id={id('ApptNotes')}
          name={modal ? undefined : 'apptNotes'}
          rows={modal ? 2 : 3}
          maxLength={400}
          value={values.notes}
          onChange={(event) => setValue('notes', event.target.value)}
          placeholder={t.placeholderNotes}
          className={`${fieldStyles[size]} resize-y`}
        />
      </div>

      {!modal && (
        <>
          <p className="text-xs leading-relaxed text-gray-500">
            {t.bookingPrivacyNotice}
          </p>

          <button
            type="submit"
            className="w-full min-h-12 px-6 py-3 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
          >
            <WhatsappIcon />
            <span>{t.submitBookingBtn}</span>
          </button>
        </>
      )}

      {modal && (
        <button
          type="submit"
          className="w-full min-h-11 px-5 py-3 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
        >
          <WhatsappIcon />
          <span>{t.modalSubmitBookingBtn}</span>
        </button>
      )}
    </form>
  );
}
