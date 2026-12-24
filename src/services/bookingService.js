const STORAGE_KEY = 'shothouse_weddings_bookings';
const WEBHOOK_URL = (import.meta.env.VITE_GOOGLE_APPS_SCRIPT_WEBHOOK_URL || '').trim();

const SHEET_HEADERS = [
  'Reference Code',
  'Created At',
  'Booking Type',
  'Client Name',
  'Partner Name',
  'Phone',
  'Email',
  'Purpose',
  'Selected Package',
  'Event Location',
  'Start Date',
  'End Date',
  'Notes',
  'Status',
];

function generateReferenceCode() {
  const year = new Date().getFullYear();
  const suffix = Math.random().toString(16).slice(2, 6).toUpperCase().padEnd(4, '0');
  return `SHW-${year}-${suffix}`;
}

function readLocalBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalBooking(booking) {
  try {
    const existing = readLocalBookings();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([booking, ...existing]));
  } catch {
    // Ignore storage quota / private-mode restrictions
  }
}

function toSheetCell(value) {
  const str = String(value ?? '');
  // Prefix leading formula characters (e.g. "+91 ...") so Google Sheets stores plain text instead of #ERROR!
  return /^[=+\-@]/.test(str) ? `'${str}` : str;
}

async function sendToGoogleSheetWebhook(booking) {
  if (!WEBHOOK_URL) return { configured: false, synced: false };

  const row = [
    booking.referenceCode,
    booking.createdAt,
    booking.bookingType,
    booking.clientName,
    booking.partnerName,
    booking.phone,
    booking.email,
    booking.purpose,
    booking.selectedPackage,
    booking.eventLocation,
    booking.startDate,
    booking.endDate,
    booking.notes,
    booking.status,
  ].map(toSheetCell);

  // Use text/plain to avoid CORS preflight failures against Google Apps Script web apps
  const res = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ headers: SHEET_HEADERS, booking, row }),
    redirect: 'follow',
  });

  const payload = await res.json().catch(() => null);
  if (!res.ok || !payload?.ok) {
    throw new Error(payload?.error || 'Could not sync booking to Google Sheets.');
  }

  return { configured: true, synced: true };
}

export const bookingService = {
  async createBooking(payload) {
    const booking = {
      referenceCode: generateReferenceCode(),
      bookingType: payload.bookingType || 'date_reservation',
      clientName: payload.clientName || '',
      partnerName: payload.partnerName || '',
      phone: payload.phone || '',
      email: payload.email || '',
      purpose: payload.purpose || 'Wedding',
      selectedPackage: payload.selectedPackage || '',
      eventLocation: payload.eventLocation || '',
      startDate: payload.startDate || '',
      endDate: payload.endDate || '',
      notes: payload.notes || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    saveLocalBooking(booking);

    let sheetSync = { configured: false, synced: false };
    if (WEBHOOK_URL) {
      try {
        sheetSync = await sendToGoogleSheetWebhook(booking);
      } catch (err) {
        sheetSync = { configured: true, synced: false, error: err.message };
      }
    }

    return {
      success: true,
      message: 'Date reservation received. Our senior producer will reach out within 2 hours.',
      data: booking,
      sheetSync,
    };
  },

  getBookings() {
    return readLocalBookings();
  },
};
