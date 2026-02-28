import express from 'express';
import { symptomChecker, explainPrescription } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';
import { checkSubscription } from '../middleware/subscriptionMiddleware.js';

const router = express.Router();

router.post('/symptom-checker', protect, authorizeRoles('doctor'), checkSubscription, symptomChecker);
router.post('/explain-prescription', protect, checkSubscription, explainPrescription);

export default router;
