import asyncHandler from 'express-async-handler';
import { GoogleGenAI } from '@google/genai';
import DiagnosisLog from '../models/DiagnosisLog.js';

// Initialize the GenAI client
// Note: Fallback logic will handle the case where the API key is not configured or the service is down.
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || 'dummy_key_for_fallback'
});

// @desc    Smart Symptom Checker
// @route   POST /api/ai/symptom-checker
// @access  Private (Doctor) + Pro Subscription
const symptomChecker = asyncHandler(async (req, res) => {
    const { patientId, symptoms, age, gender, medicalHistory } = req.body;

    if (!symptoms) {
        res.status(400);
        throw new Error('Symptoms are required');
    }

    // Graceful Fallback if API key is not set or valid
    if (!process.env.GEMINI_API_KEY) {
        return res.status(200).json({
            success: false,
            message: "AI service temporarily unavailable (API Key missing)",
            fallbackData: {
                possibleConditions: ["Diagnosis Requires Doctor Evaluation"],
                riskLevel: "Unknown",
                suggestedTests: ["General Checkup"]
            }
        });
    }

    try {
        const prompt = `
      Act as a medical AI assistant. Analyze the following patient data and provide possible conditions, risk level, and suggested tests.
      Format the response as JSON with the following keys: 'possibleConditions' (array of strings), 'riskLevel' (string: Low, Medium, High), 'suggestedTests' (array of strings).
      
      Patient Data:
      Age: ${age || 'Unknown'}
      Gender: ${gender || 'Unknown'}
      Symptoms: ${symptoms}
      Medical History: ${medicalHistory || 'None'}
    `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        // Remove markdown codeblock artifacts if they exist
        let responseText = response.text.replace(/```json/g, '').replace(/```/g, '');
        const data = JSON.parse(responseText);

        // Save DiagnosisLog
        if (patientId) {
            await DiagnosisLog.create({
                patientId,
                symptoms,
                aiResponse: JSON.stringify(data.possibleConditions),
                riskLevel: data.riskLevel,
            });
        }

        res.json({
            success: true,
            data
        });

    } catch (error) {
        console.error('AI Error:', error);
        res.status(200).json({
            success: false,
            message: "AI service temporarily unavailable",
            fallbackData: {
                possibleConditions: ["Diagnosis Requires Doctor Evaluation"],
                riskLevel: "Unknown",
                suggestedTests: ["General Checkup"]
            }
        });
    }
});

// @desc    Prescription Explanation
// @route   POST /api/ai/explain-prescription
// @access  Private (Doctor, Patient) + Pro Subscription
const explainPrescription = asyncHandler(async (req, res) => {
    const { medicines, instructions, language } = req.body;

    if (!medicines) {
        res.status(400);
        throw new Error('Medicines data is required');
    }

    if (!process.env.GEMINI_API_KEY) {
        return res.status(200).json({
            success: false,
            message: "AI service temporarily unavailable (API Key missing)",
            explanation: "Please consult your doctor directly for detailed explanation of this prescription."
        });
    }

    try {
        const langPrompt = language === 'urdu' ? 'Explain in Urdu.' : 'Explain in English.';

        const prompt = `
      You are a helpful pharmacist AI. Explain the following prescription to a patient in simple terms.
      Include lifestyle recommendations and preventive advice. ${langPrompt}
      
      Medicines: ${JSON.stringify(medicines)}
      Doctor's Instructions: ${instructions || 'None'}
    `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        res.json({
            success: true,
            explanation: response.text
        });

    } catch (error) {
        console.error('AI Error:', error);
        res.status(200).json({
            success: false,
            message: "AI service temporarily unavailable",
            explanation: "Please consult your doctor directly for detailed explanation of this prescription."
        });
    }
});

export { symptomChecker, explainPrescription };
