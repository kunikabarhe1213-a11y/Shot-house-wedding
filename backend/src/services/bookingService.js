import crypto from 'node:crypto';
import { bookingModel } from '../models/bookingModel.js';
import { validateBookingPayload } from '../utils/validators.js';
import { googleSheetsService } from './googleSheetsService.js';

function generateReferenceCode() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `SHW-${year}-${suffix}`;
}

export const bookingService = {
  async createBooking(payload) {
    const { isValid, errors, sanitized } = validateBookingPayload(payload);
    if (!isValid) {
      const error = new Error('Validation failed for booking submission.');
      error.statusCode = 400;
      error.errors = errors;
      throw error;
    }

    let referenceCode = generateReferenceCode();
    while (bookingModel.findByReference(referenceCode)) {
      referenceCode = generateReferenceCode();
    }

    let created = bookingModel.create({
      referenceCode,
      ...sanitized,
      status: 'pending',
    });

    const sheetSync = await googleSheetsService.appendBooking(created);
    if (sheetSync.synced) {
      created = bookingModel.markSheetSynced(created.id);
    }

    return {
      booking: created,
      sheetSync,
    };
  },

  listBookings(query = {}) {
    const limit = Math.min(Math.max(Number(query.limit) || 50, 1), 100);
    const offset = Math.max(Number(query.offset) || 0, 0);
    return bookingModel.findAll({ limit, offset });
  },

  getBooking(idOrRef) {
    const numericId = Number(idOrRef);
    const booking =
      Number.isInteger(numericId) && numericId > 0
        ? bookingModel.findById(numericId)
        : bookingModel.findByReference(String(idOrRef));

    if (!booking) {
      const error = new Error('Booking reservation not found.');
      error.statusCode = 404;
      throw error;
    }
    return booking;
  },

  updateStatus(id, status) {
    const allowedStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];
    if (!allowedStatuses.includes(status)) {
      const error = new Error(`Invalid status. Must be one of: ${allowedStatuses.join(', ')}`);
      error.statusCode = 400;
      throw error;
    }
    const updated = bookingModel.updateStatus(Number(id), status);
    if (!updated) {
      const error = new Error('Booking reservation not found.');
      error.statusCode = 404;
      throw error;
    }
    return updated;
  },

  async syncToGoogleSheet(idOrRef) {
    const booking = this.getBooking(idOrRef);
    const sheetSync = await googleSheetsService.appendBooking(booking);
    const updated = sheetSync.synced ? bookingModel.markSheetSynced(booking.id) : booking;
    return { booking: updated, sheetSync };
  },

  getGoogleSheetsStatus() {
    return googleSheetsService.getConfigStatus();
  },
};
