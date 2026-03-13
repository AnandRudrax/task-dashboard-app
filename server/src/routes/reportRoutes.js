import { Router } from 'express';
import { dailyReport, monthlyReport, weeklyReport } from '../controllers/reportController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);
router.get('/daily', dailyReport);
router.get('/weekly', weeklyReport);
router.get('/monthly', monthlyReport);

export default router;
