import express from 'express';
import {
    createPrescription,
    getPrescriptions,
} from '../controllers/prescriptionController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router
    .route('/')
    .post(protect, authorizeRoles('doctor'), createPrescription);

router
    .route('/:patientId')
    .get(protect, getPrescriptions);

export default router;
