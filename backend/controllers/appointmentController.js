import asyncHandler from 'express-async-handler';
import Appointment from '../models/Appointment.js';

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Private (Receptionist, Patient)
const createAppointment = asyncHandler(async (req, res) => {
    const { patientId, doctorId, date } = req.body;

    if (!patientId || !doctorId || !date) {
        res.status(400);
        throw new Error('Please provide all required fields');
    }

    const appointment = new Appointment({
        patientId,
        doctorId,
        date,
    });

    const createdAppointment = await appointment.save();
    res.status(201).json(createdAppointment);
});

// @desc    Get all appointments (or filtered by role)
// @route   GET /api/appointments
// @access  Private
const getAppointments = asyncHandler(async (req, res) => {
    let query = {};

    if (req.user.role === 'doctor') {
        query.doctorId = req.user._id; // Doctor sees only their appointments
    } else if (req.user.role === 'patient') {
        // Patient needs their patientId. This logic assumes user is a patient.
        // In a real app, Patient model might have a userId link.
        // For this hackathon, we might need to find the Patient where contact matches, or something.
        // Let's assume a Patient user can only search appointments by passing their patientId in query for now, or we'll filter it.
        if (req.query.patientId) {
            query.patientId = req.query.patientId;
        }
    }

    const appointments = await Appointment.find(query)
        .populate('patientId', 'name age gender contact')
        .populate('doctorId', 'name email');

    res.json(appointments);
});

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private (Doctor, Receptionist, Admin)
const updateAppointmentStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;

    const appointment = await Appointment.findById(req.params.id);

    if (appointment) {
        appointment.status = status;
        const updatedAppointment = await appointment.save();
        res.json(updatedAppointment);
    } else {
        res.status(404);
        throw new Error('Appointment not found');
    }
});

// @desc    Cancel appointment
// @route   DELETE /api/appointments/:id
// @access  Private
const cancelAppointment = asyncHandler(async (req, res) => {
    const appointment = await Appointment.findById(req.params.id);

    if (appointment) {
        appointment.status = 'cancelled';
        await appointment.save();
        res.json({ message: 'Appointment cancelled' });
    } else {
        res.status(404);
        throw new Error('Appointment not found');
    }
});

export { createAppointment, getAppointments, updateAppointmentStatus, cancelAppointment };
