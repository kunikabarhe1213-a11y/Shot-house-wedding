const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getLocalDateISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Validates reservation and service order form fields consistently across booking views.
 */
export function validateBookingFields(
  form,
  {
    requireFutureDate = false,
    clientNameMessage = 'Please enter your full name (at least 2 characters).',
    locationMessage = 'Please enter the celebration city or venue location.',
    startDateMessage = 'Please select your celebration start date.',
  } = {}
) {
  const errors = {};

  if (!form.clientName?.trim() || form.clientName.trim().length < 2) {
    errors.clientName = clientNameMessage;
  }

  const phoneDigits = (form.phone || '').replace(/\D/g, '');
  if (!form.phone?.trim() || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 7–15 digit phone or WhatsApp number.';
  }

  if (!form.email?.trim() || !EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.eventLocation?.trim()) {
    errors.eventLocation = locationMessage;
  }

  if (!form.startDate) {
    errors.startDate = startDateMessage;
  } else if (requireFutureDate) {
    const todayISO = getLocalDateISO();
    if (form.startDate < todayISO) {
      errors.startDate = 'Start date cannot be in the past.';
    }
  }

  if (form.endDate && form.startDate && form.endDate < form.startDate) {
    errors.endDate = 'End date cannot be earlier than the start date.';
  }

  return errors;
}
