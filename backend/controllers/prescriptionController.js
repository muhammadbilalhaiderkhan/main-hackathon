import asyncHandler from 'express-async-handler';
import Prescription from '../models/Prescription.js';

// @desc    Create new prescription
// @route   POST /api/prescriptions
// @access  Private (Doctor)
const createPrescription = asyncHandler(async (req, res) => {
    const { patientId, medicines, instructions } = req.body;

    if (!patientId || !medicines || medicines.length === 0) {
        res.status(400);
        throw new Error('Please provide patient ID and medicines');
    }

    const prescription = new Prescription({
        patientId,
        doctorId: req.user._id,
        medicines,
        instructions,
    });

    const createdPrescription = await prescription.save();
    res.status(201).json(createdPrescription);
});

// @desc    Get prescriptions for a patient
// @route   GET /api/prescriptions/:patientId
// @access  Private (Doctor, Patient, Receptionist, Admin)
const getPrescriptions = asyncHandler(async (req, res) => {
    const prescriptions = await Prescription.find({ patientId: req.params.patientId })
        .populate('doctorId', 'name email')
        .sort({ createdAt: -1 });

    res.json(prescriptions);
});

export { createPrescription, getPrescriptions };
