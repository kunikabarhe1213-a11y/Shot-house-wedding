import { bookingService } from '../services/bookingService.js';

export const bookingController = {
  async createBooking(req, res, next) {
    try {
      const { booking, sheetSync } = await bookingService.createBooking(req.body);
      res.status(201).json({
        success: true,
        message: 'Date reservation received. Our senior producer will reach out within 2 hours.',
        data: booking,
        sheetSync,
      });
    } catch (err) {
      next(err);
    }
  },

  getBookings(req, res, next) {
    try {
      const bookings = bookingService.listBookings(req.query);
      res.json({
        success: true,
        count: bookings.length,
        data: bookings,
      });
    } catch (err) {
      next(err);
    }
  },

  getBookingById(req, res, next) {
    try {
      const booking = bookingService.getBooking(req.params.id);
      res.json({
        success: true,
        data: booking,
      });
    } catch (err) {
      next(err);
    }
  },

  updateBookingStatus(req, res, next) {
    try {
      const updated = bookingService.updateStatus(req.params.id, req.body?.status);
      res.json({
        success: true,
        message: 'Booking status updated.',
        data: updated,
      });
    } catch (err) {
      next(err);
    }
  },

  async syncBookingToSheet(req, res, next) {
    try {
      const result = await bookingService.syncToGoogleSheet(req.params.id);
      const statusCode = result.sheetSync.synced ? 200 : 502;
      res.status(statusCode).json({
        success: result.sheetSync.synced,
        message: result.sheetSync.synced
          ? 'Booking synced to Google Sheet.'
          : result.sheetSync.error || result.sheetSync.message,
        data: result.booking,
        sheetSync: result.sheetSync,
      });
    } catch (err) {
      next(err);
    }
  },

  getSheetStatus(_req, res) {
    res.json({
      success: true,
      data: bookingService.getGoogleSheetsStatus(),
    });
  },
};
