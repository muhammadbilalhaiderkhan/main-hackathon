import express from 'express';
import {
    getPatients,
    getPatientById,
    createPatient,
    updatePatient,
} from '../controllers/patientController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router
    .route('/')
    .get(protect, authorizeRoles('admin', 'receptionist', 'doctor'), getPatients)
    .post(protect, authorizeRoles('admin', 'receptionist'), createPatient);

router
    .route('/:id')
    .get(protect, getPatientById)
    .put(protect, authorizeRoles('admin', 'receptionist'), updatePatient);

export default router;
