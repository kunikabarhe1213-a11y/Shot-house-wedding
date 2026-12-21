import { Router } from 'express';
import { catalogController } from '../controllers/catalogController.js';

const router = Router();

router.get('/packages', catalogController.getPackages);
router.get('/services', catalogController.getServices);

export default router;
