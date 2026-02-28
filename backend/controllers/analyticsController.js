import asyncHandler from 'express-async-handler';
import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';
import Prescription from '../models/Prescription.js';
import User from '../models/User.js';
import DiagnosisLog from '../models/DiagnosisLog.js';

// @desc    Get dashboard analytics
// @route   GET /api/analytics
// @access  Private (Admin, Doctor)
const getAnalytics = asyncHandler(async (req, res) => {
    if (req.user.role === 'admin') {
        // Admin Analytics
        const totalPatients = await Patient.countDocuments();
        const totalDoctors = await User.countDocuments({ role: 'doctor' });

        // Monthly appointments for the current year (simplified aggregation)
        const currentYear = new Date().getFullYear();
        const monthlyAppointments = await Appointment.aggregate([
            {
                $match: {
                    date: {
                        $gte: new Date(`${currentYear}-01-01`),
                        $lt: new Date(`${currentYear + 1}-01-01`),
                    }
                }
            },
            {
                $group: {
                    _id: { $month: "$date" },
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { _id: 1 }
            }
        ]);

        // Simulated revenue (e.g., $50 per confirmed appointment)
        const confirmedCount = await Appointment.countDocuments({ status: 'completed' });
        const simulatedRevenue = confirmedCount * 50;

        // Most common diagnosis
        const commonDiagnosis = await DiagnosisLog.aggregate([
            {
                $group: {
                    _id: "$symptoms", // Simplification: grouping by symptoms text or aiResponse
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            },
            {
                $limit: 5
            }
        ]);

        res.json({
            role: 'admin',
            totalPatients,
            totalDoctors,
            monthlyAppointments,
            simulatedRevenue,
            commonDiagnosis
        });
    } else if (req.user.role === 'doctor') {
        // Doctor Analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const dailyAppointments = await Appointment.countDocuments({
            doctorId: req.user._id,
            date: { $gte: today, $lt: tomorrow }
        });

        const monthlyStats = await Appointment.countDocuments({ doctorId: req.user._id });
        const prescriptionCount = await Prescription.countDocuments({ doctorId: req.user._id });

        res.json({
            role: 'doctor',
            dailyAppointments,
            monthlyAppointments: monthlyStats, // simplification
            prescriptionCount
        });
    } else {
        res.status(403);
        throw new Error('Not authorized to view analytics');
    }
});

export { getAnalytics };
