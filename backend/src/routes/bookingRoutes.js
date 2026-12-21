import { Router } from 'express';
import { bookingController } from '../controllers/bookingController.js';

const router = Router();

router.get('/sheets/status', bookingController.getSheetStatus);
router.post('/', bookingController.createBooking);
router.get('/', bookingController.getBookings);
router.get('/:id', bookingController.getBookingById);
router.patch('/:id/status', bookingController.updateBookingStatus);
router.post('/:id/sync-sheet', bookingController.syncBookingToSheet);

export default router;
