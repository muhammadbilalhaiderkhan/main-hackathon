import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema(
    {
        patientId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Patient',
        },
        doctorId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        medicines: [
            {
                name: { type: String, required: true },
                dosage: { type: String, required: true },
            },
        ],
        instructions: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

const Prescription = mongoose.model('Prescription', prescriptionSchema);
export default Prescription;
