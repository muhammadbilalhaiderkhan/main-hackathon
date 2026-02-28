import express from 'express';
import {
    createAppointment,
    getAppointments,
    updateAppointmentStatus,
    cancelAppointment,
} from '../controllers/appointmentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router
    .route('/')
    .post(protect, authorizeRoles('receptionist', 'patient', 'admin'), createAppointment)
    .get(protect, getAppointments);

router
    .route('/:id/status')
    .put(protect, authorizeRoles('doctor', 'receptionist', 'admin'), updateAppointmentStatus);

router
    .route('/:id')
    .delete(protect, cancelAppointment);

export default router;
