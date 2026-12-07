import { salonConfig } from '../data/services.js';

export function formatServicePriceBadge(service, language, t) {
  if (service.priceType === 'fixed') {
    return language === 'ar'
      ? `${service.price} ${t.aedPrefix}`
      : `${t.aedPrefix} ${service.price}`;
  }

  if (service.priceType === 'starting') {
    return language === 'ar'
      ? `${t.startingFromPrefix} ${service.price} ${t.aedPrefix}`
      : `${t.startingFromPrefix} ${service.price}`;
  }

  return t.contactForPrice;
}

export function calculateEstimatedPricing(selectedServices) {
  return selectedServices.reduce(
    (estimate, service) => {
      if ((service.priceType === 'fixed' || service.priceType === 'starting') && typeof service.price === 'number') {
        estimate.knownSum += service.price;
      }
      if (service.priceType === 'starting') estimate.hasStartingPrice = true;
      if (service.priceType === 'quote') estimate.hasQuoteRequired = true;
      return estimate;
    },
    { knownSum: 0, hasStartingPrice: false, hasQuoteRequired: false },
  );
}

export function formatEstimatedTotal(selectedServices, language, t) {
  const { knownSum, hasStartingPrice, hasQuoteRequired } = calculateEstimatedPricing(selectedServices);
  if (knownSum === 0 && hasQuoteRequired) {
    return { total: t.contactForPrice, note: t.totalNoteQuoteOnly };
  }

  const amount = language === 'ar' ? `${knownSum} ${t.aedPrefix}` : `${t.aedPrefix} ${knownSum}`;
  if (hasStartingPrice && hasQuoteRequired) {
    return {
      total: `${t.startingFromPrefix} ${amount} + ${t.quoteShortBadge}`,
      note: `${t.totalNoteStarting} ${t.totalNoteMixed}`,
    };
  }
  if (hasStartingPrice) {
    return { total: `${t.startingFromPrefix} ${amount}`, note: t.totalNoteStarting };
  }
  if (hasQuoteRequired) {
    return { total: `${amount} + ${t.quoteShortBadge}`, note: t.totalNoteMixed };
  }
  return { total: amount, note: t.totalNoteFixed };
}

export function formatWhatsappEstimate(selectedServices) {
  const { knownSum, hasStartingPrice, hasQuoteRequired } = calculateEstimatedPricing(selectedServices);
  if (knownSum === 0 && hasQuoteRequired) return 'Quotation to be provided by owner';
  if (hasStartingPrice && hasQuoteRequired) return `Starting from AED ${knownSum} + Owner Quotation`;
  if (hasStartingPrice) return `Starting from AED ${knownSum}`;
  if (hasQuoteRequired) return `AED ${knownSum} + Owner Quotation`;
  return `AED ${knownSum}`;
}

export function formatServiceForWhatsapp(service) {
  return `${service.name.en} (${formatServicePriceBadge(service, 'en', { aedPrefix: salonConfig.currencyCode, startingFromPrefix: 'Starting from AED', contactForPrice: 'Contact for Price' })})`;
}
