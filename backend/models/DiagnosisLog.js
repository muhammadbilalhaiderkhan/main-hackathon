import mongoose from 'mongoose';

const diagnosisLogSchema = new mongoose.Schema(
    {
        patientId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Patient',
        },
        symptoms: {
            type: String,
            required: true,
        },
        aiResponse: {
            type: String,
            required: true,
        },
        riskLevel: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const DiagnosisLog = mongoose.model('DiagnosisLog', diagnosisLogSchema);
export default DiagnosisLog;
