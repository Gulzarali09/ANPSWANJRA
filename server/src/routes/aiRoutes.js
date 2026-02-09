import { Router } from 'express';
import { askAi } from '../controllers/aiController.js';
import { auth } from '../middleware/auth.js';

const router = Router();
router.post('/assist', auth(), askAi);
export default router;
