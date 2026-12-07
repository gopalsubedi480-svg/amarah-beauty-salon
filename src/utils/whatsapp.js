import { salonConfig } from '../data/services.js';
import { formatServiceForWhatsapp, formatWhatsappEstimate } from './priceCalculator.js';

export function buildWhatsappMessage({ form, selectedServices }) {
  const [primaryService, ...additionalServices] = selectedServices;

  return [
    'Hello Amarah Beauty Salon!',
    '',
    'I would like to request an appointment.',
    '',
    `Customer Name: ${form.name.trim()}`,
    `Phone Number: ${form.phone.trim()}`,
    `Preferred Language: ${form.preferredLanguage}`,
    `Selected Service: ${formatServiceForWhatsapp(primaryService)}`,
    `Additional Service: ${additionalServices.length > 0 ? additionalServices.map(formatServiceForWhatsapp).join(', ') : 'None'}`,
    `Appointment Date: ${form.date}`,
    `Preferred Time: ${form.time}`,
    `Location: ${form.location.trim()}`,
    `Additional Notes: ${form.notes.trim() || 'None'}`,
    '',
    `Estimated Total: ${formatWhatsappEstimate(selectedServices)}`,
    '',
    'Please confirm my appointment.',
    '',
    'Thank you!',
  ].join('\n');
}

export function createWhatsappUrl(message) {
  return `https://wa.me/${salonConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
