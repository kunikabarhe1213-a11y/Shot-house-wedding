export const ALLOWED_PURPOSES = [
  'Wedding',
  'Short Films',
  'Documentaries',
  'Commercial Advertising',
  'Commercial Advertisements',
  'Feature Film',
  'Feature Films',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function sanitizeText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function validateBookingPayload(payload = {}) {
  const errors = {};

  const bookingType = sanitizeText(payload.bookingType) || 'date_reservation';
  const clientName = sanitizeText(payload.clientName || payload.name);
  const partnerName = sanitizeText(payload.partnerName);
  const phone = sanitizeText(payload.phone);
  const email = sanitizeText(payload.email);
  const purpose = sanitizeText(payload.purpose) || 'Wedding';
  const selectedPackage = sanitizeText(payload.selectedPackage || payload.packageName);
  const eventLocation = sanitizeText(payload.eventLocation || payload.location);
  const startDate = sanitizeText(payload.startDate || payload.dateStart);
  const endDate = sanitizeText(payload.endDate || payload.dateEnd);
  const notes = sanitizeText(payload.notes || payload.note);

  if (!clientName || clientName.length < 2) {
    errors.clientName = 'Please enter a valid name (at least 2 characters).';
  } else if (clientName.length > 120) {
    errors.clientName = 'Name must be 120 characters or fewer.';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone or WhatsApp number (7–15 digits).';
  }

  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (bookingType === 'service_order' && !email) {
    errors.email = 'Email address is required for production enquiries.';
  }

  if (!purpose || !ALLOWED_PURPOSES.includes(purpose)) {
    errors.purpose = 'Please select a valid commission purpose.';
  }

  if (bookingType === 'date_reservation' && !eventLocation) {
    errors.eventLocation = 'Please enter the wedding or celebration location.';
  }

  if (!startDate || !DATE_REGEX.test(startDate)) {
    errors.startDate = 'Please select a valid start date (YYYY-MM-DD).';
  } else {
    const parsedStart = new Date(`${startDate}T00:00:00Z`);
    if (Number.isNaN(parsedStart.getTime())) {
      errors.startDate = 'Invalid start date.';
    }
  }

  if (endDate) {
    if (!DATE_REGEX.test(endDate)) {
      errors.endDate = 'Invalid end date format (YYYY-MM-DD).';
    } else if (startDate && endDate < startDate) {
      errors.endDate = 'End date cannot be earlier than the start date.';
    }
  }

  if (notes.length > 2000) {
    errors.notes = 'Additional notes must be 2000 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      bookingType,
      clientName,
      partnerName,
      phone,
      email,
      purpose,
      selectedPackage,
      eventLocation,
      startDate,
      endDate,
      notes,
    },
  };
}
