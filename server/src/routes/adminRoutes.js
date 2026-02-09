import { Router } from 'express';
import { dashboardStats } from '../controllers/adminController.js';
import { auth } from '../middleware/auth.js';

const router = Router();
router.get('/stats', auth(['admin', 'principal', 'director']), dashboardStats);
export default router;
