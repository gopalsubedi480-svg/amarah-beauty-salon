import { useCallback, useEffect, useMemo, useState } from 'react';
import { services } from '../data/services.js';
import { buildWhatsappMessage, createWhatsappUrl } from '../utils/whatsapp.js';

const emptyForm = {
  name: '',
  phone: '',
  location: '',
  preferredLanguage: 'English',
  date: '',
  time: '',
  notes: '',
};

function getTodayDate() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

export function useBooking(language, t) {
  const [form, setForm] = useState(emptyForm);
  const [modalForm, setModalForm] = useState(emptyForm);
  const [primaryServiceId, setPrimaryServiceId] = useState('');
  const [extraServiceIds, setExtraServiceIds] = useState([]);
  const [selectedCardServiceIds, setSelectedCardServiceIds] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isBookingModalOpen, setBookingModalOpen] = useState(false);
  const [isReturnModalOpen, setReturnModalOpen] = useState(false);
  const [confirmationVisible, setConfirmationVisible] = useState(false);
  const [modalConfirmationVisible, setModalConfirmationVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [copyComplete, setCopyComplete] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState('');
  const [preparedUrl, setPreparedUrl] = useState(`https://wa.me/971501172954`);
  const [awaitingWhatsappReturn, setAwaitingWhatsappReturn] = useState(false);
  const [whatsappLaunchedAt, setWhatsappLaunchedAt] = useState(0);

  const selectedServices = useMemo(() => {
    const ids = [primaryServiceId, ...extraServiceIds.filter((id) => id !== primaryServiceId)].filter(Boolean);
    return ids.map((id) => services.find((service) => service.id === id)).filter(Boolean);
  }, [extraServiceIds, primaryServiceId]);

  const cardServices = useMemo(
    () => selectedCardServiceIds.map((id) => services.find((service) => service.id === id)).filter(Boolean),
    [selectedCardServiceIds],
  );

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();
    return services.filter((service) => {
      if (activeCategory !== 'all' && service.category !== activeCategory) return false;
      if (!query) return true;
      return [service.name.en, service.name.ar, service.description.en, service.description.ar]
        .some((value) => value.toLocaleLowerCase().includes(query));
    });
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    document.body.style.overflow = isBookingModalOpen || isReturnModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isBookingModalOpen, isReturnModalOpen]);

  function updateForm(field, value, isModal = false) {
    (isModal ? setModalForm : setForm)((current) => ({ ...current, [field]: value }));
  }

  function updatePrimaryService(serviceId) {
    setPrimaryServiceId(serviceId);
  }

  function toggleExtraService(serviceId) {
    setExtraServiceIds((current) => current.includes(serviceId)
      ? current.filter((id) => id !== serviceId)
      : [...current, serviceId]);
  }

  function clearAdditionalServices() {
    setExtraServiceIds([]);
  }

  function syncCardsToBooking(ids) {
    setSelectedCardServiceIds(ids);
    setPrimaryServiceId(ids[0] || '');
    setExtraServiceIds(ids.slice(1));
  }

  function toggleServiceCard(serviceId) {
    const next = selectedCardServiceIds.includes(serviceId)
      ? selectedCardServiceIds.filter((id) => id !== serviceId)
      : [...selectedCardServiceIds, serviceId];
    syncCardsToBooking(next);
  }

  function selectServiceAndOpenModal(serviceId) {
    const next = selectedCardServiceIds.includes(serviceId)
      ? selectedCardServiceIds
      : [...selectedCardServiceIds, serviceId];
    syncCardsToBooking(next);
    setModalConfirmationVisible(false);
    setBookingModalOpen(true);
  }

  function clearSelectedCards() {
    syncCardsToBooking([]);
  }

  function openBookingModal() {
    setModalConfirmationVisible(false);
    setBookingModalOpen(true);
  }

  function closeBookingModal() {
    setBookingModalOpen(false);
  }

  function setError(key, message) {
    setFieldErrors((current) => ({ ...current, [key]: message }));
  }

  function clearError(key) {
    setError(key, '');
  }

  function validateForm(values, prefix, requirePrimary) {
    const errors = {};
    if (values.name.trim().length < 2) errors.name = t.errNameRequired;
    if (values.phone.replace(/\D/g, '').length < 7) errors.phone = t.errPhoneRequired;
    if (values.location.trim().length < 2) errors.location = t.errLocationRequired;
    if (requirePrimary && !primaryServiceId) errors.primaryService = t.errServiceRequired;
    if (!values.date) errors.date = t.errDateRequired;
    else if (values.date < getTodayDate()) errors.date = t.errDatePast;
    if (!values.time) errors.time = t.errTimeRequired;

    const errorKeys = prefix === 'modal'
      ? { name: 'modalName', phone: 'modalPhone', location: 'modalLocation', date: 'modalDate', time: 'modalTime' }
      : { name: 'custName', phone: 'custPhone', location: 'custLocation', primaryService: 'primaryService', date: 'apptDate', time: 'apptTime' };
    Object.entries(errorKeys).forEach(([field, errorKey]) => {
      const message = errors[field];
      setError(errorKey, message || '');
    });
    return Object.keys(errors).length === 0;
  }

  function launchWhatsapp(message) {
    const url = createWhatsappUrl(message);
    setPreparedMessage(message);
    setPreparedUrl(url);
    setAwaitingWhatsappReturn(true);
    setWhatsappLaunchedAt(Date.now());
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function submitMainForm(event) {
    event.preventDefault();
    if (!validateForm(form, '', true)) return;
    const message = buildWhatsappMessage({ form, selectedServices });
    setConfirmationVisible(true);
    window.setTimeout(() => {
      document.getElementById('bookingConfirmationPanel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 0);
    launchWhatsapp(message);
  }

  function submitModalForm(event) {
    event.preventDefault();
    if (!validateForm(modalForm, 'modal', false) || cardServices.length === 0) return;
    setModalConfirmationVisible(true);
    launchWhatsapp(buildWhatsappMessage({ form: modalForm, selectedServices: cardServices }));
  }

  const onWhatsappReturn = useCallback(() => {
    if (!awaitingWhatsappReturn || Date.now() - whatsappLaunchedAt <= 1200) return;
    setAwaitingWhatsappReturn(false);
    closeBookingModal();
    setReturnModalOpen(true);
  }, [awaitingWhatsappReturn, whatsappLaunchedAt]);

  useEffect(() => {
    function onVisibilityChange() {
      if (document.visibilityState === 'visible') onWhatsappReturn();
    }

    function onWindowFocus() {
      if (!awaitingWhatsappReturn || Date.now() - whatsappLaunchedAt <= 2000) return;
      window.setTimeout(() => {
        if (document.visibilityState === 'visible') onWhatsappReturn();
      }, 250);
    }

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', onWindowFocus);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('focus', onWindowFocus);
    };
  }, [onWhatsappReturn]);

  async function copyPreparedMessage() {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopyComplete(true);
      window.setTimeout(() => setCopyComplete(false), 2500);
    } catch (error) {
      const textarea = document.createElement('textarea');
      textarea.value = preparedMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      textarea.remove();
      if (!copied) {
        window.alert(language === 'ar' ? 'تعذر نسخ الرسالة.' : 'Unable to copy the message.');
        return;
      }
      setCopyComplete(true);
      window.setTimeout(() => setCopyComplete(false), 2500);
    }
  }

  function dismissReturnModal() {
    setReturnModalOpen(false);
  }

  return {
    activeCategory,
    cardServices,
    clearAdditionalServices,
    clearError,
    clearSelectedCards,
    closeBookingModal,
    confirmationVisible,
    copyComplete,
    copyPreparedMessage,
    dateMin: getTodayDate(),
    extraServiceIds,
    fieldErrors,
    filteredServices,
    form,
    isBookingModalOpen,
    isReturnModalOpen,
    launchWhatsapp,
    modalConfirmationVisible,
    modalForm,
    onWhatsappReturn,
    openBookingModal,
    preparedUrl,
    primaryServiceId,
    searchQuery,
    selectedCardServiceIds,
    selectedServices,
    setActiveCategory,
    setSearchQuery,
    submitMainForm,
    submitModalForm,
    toggleExtraService,
    toggleServiceCard,
    selectServiceAndOpenModal,
    updateForm,
    updatePrimaryService,
    dismissReturnModal,
  };
}
