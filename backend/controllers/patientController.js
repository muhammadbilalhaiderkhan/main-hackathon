import asyncHandler from 'express-async-handler';
import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';
import Prescription from '../models/Prescription.js';
import DiagnosisLog from '../models/DiagnosisLog.js';

// @desc    Get all patients
// @route   GET /api/patients
// @access  Private (Admin, Receptionist, Doctor)
const getPatients = asyncHandler(async (req, res) => {
    const patients = await Patient.find({}).populate('createdBy', 'name email');
    res.json(patients);
});

// @desc    Get patient by ID with full medical history
// @route   GET /api/patients/:id
// @access  Private
const getPatientById = asyncHandler(async (req, res) => {
    const patient = await Patient.findById(req.params.id).populate('createdBy', 'name email');

    if (patient) {
        const appointments = await Appointment.find({ patientId: patient._id }).populate('doctorId', 'name');
        const prescriptions = await Prescription.find({ patientId: patient._id }).populate('doctorId', 'name');
        const diagnosisLogs = await DiagnosisLog.find({ patientId: patient._id });

        res.json({
            patient,
            history: {
                appointments,
                prescriptions,
                diagnosisLogs,
            }
        });
    } else {
        res.status(404);
        throw new Error('Patient not found');
    }
});

// @desc    Create a patient
// @route   POST /api/patients
// @access  Private (Admin, Receptionist)
const createPatient = asyncHandler(async (req, res) => {
    // SaaS Subscription Limit Check
    if (req.user.subscriptionPlan === 'free') {
        const patientCount = await Patient.countDocuments({ createdBy: req.user._id });
        if (patientCount >= 5) {
            res.status(403);
            throw new Error('Free plan allows a maximum of 5 patients. Please upgrade to Pro.');
        }
    }

    const { name, age, gender, contact } = req.body;

    const patient = new Patient({
        name,
        age,
        gender,
        contact,
        createdBy: req.user._id,
    });

    const createdPatient = await patient.save();
    res.status(201).json(createdPatient);
});

// @desc    Update a patient
// @route   PUT /api/patients/:id
// @access  Private (Admin, Receptionist)
const updatePatient = asyncHandler(async (req, res) => {
    const { name, age, gender, contact } = req.body;

    const patient = await Patient.findById(req.params.id);

    if (patient) {
        patient.name = name || patient.name;
        patient.age = age || patient.age;
        patient.gender = gender || patient.gender;
        patient.contact = contact || patient.contact;

        const updatedPatient = await patient.save();
        res.json(updatedPatient);
    } else {
        res.status(404);
        throw new Error('Patient not found');
    }
});

export { getPatients, getPatientById, createPatient, updatePatient };
