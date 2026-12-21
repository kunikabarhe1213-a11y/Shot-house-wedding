import { Router } from 'express';
import { getDatabase } from '../config/database.js';
import bookingRoutes from './bookingRoutes.js';
import catalogRoutes from './catalogRoutes.js';

const router = Router();

router.get('/health', (_req, res) => {
  const dbCheck = getDatabase().prepare('SELECT 1 AS ok').get();
  res.json({
    success: Boolean(dbCheck?.ok),
    service: 'shothouse-weddings-api',
    database: dbCheck?.ok ? 'connected' : 'error',
    timestamp: new Date().toISOString(),
  });
});

router.use('/bookings', bookingRoutes);
router.use('/', catalogRoutes);

export default router;
