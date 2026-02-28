import React, { useState } from 'react';
import api from '../services/api';
import jsPDF from 'jspdf';
import { FileText, Download, Plus, Trash2 } from 'lucide-react';

const PrescriptionManager = ({ patientId, doctorName, patientName }) => {
    const [medicines, setMedicines] = useState([{ name: '', dosage: '' }]);
    const [instructions, setInstructions] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const addMedicineRow = () => setMedicines([...medicines, { name: '', dosage: '' }]);

    const removeMedicineRow = (index) => {
        const newMeds = [...medicines];
        newMeds.splice(index, 1);
        setMedicines(newMeds);
    };

    const handleMedChange = (index, field, value) => {
        const newMeds = [...medicines];
        newMeds[index][field] = value;
        setMedicines(newMeds);
    };

    const generatePDF = (prescriptionData) => {
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.setTextColor(29, 78, 216); // blue-700
        doc.text("Cura AI Clinic", 20, 20);

        doc.setFontSize(14);
        doc.setTextColor(50, 50, 50);
        doc.text(`Doctor: Dr. ${doctorName || "Unknown"}`, 20, 35);
        doc.text(`Patient ID: ${patientId || "Unknown"}`, 20, 45);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 140, 35);

        doc.line(20, 50, 190, 50);

        doc.setFontSize(16);
        doc.text("Prescription Content", 20, 65);

        doc.setFontSize(12);
        let yPos = 80;

        medicines.forEach((med, idx) => {
            doc.text(`${idx + 1}. ${med.name} - ${med.dosage}`, 20, yPos);
            yPos += 10;
        });

        if (instructions) {
            yPos += 10;
            doc.setFontSize(14);
            doc.text("Instructions:", 20, yPos);
            doc.setFontSize(11);

            const splitInstructions = doc.splitTextToSize(instructions, 170);
            doc.text(splitInstructions, 20, yPos + 10);
        }

        doc.save(`Prescription_${patientId}_${Date.now()}.pdf`);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!patientId) {
            setMessage({ type: 'error', text: 'Patient ID is required to create a prescription.' });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        const filledMeds = medicines.filter(m => m.name.trim() !== '' && m.dosage.trim() !== '');
        if (filledMeds.length === 0) {
            setMessage({ type: 'error', text: 'Add at least one medicine.' });
            setLoading(false);
            return;
        }

        try {
            const response = await api.post('/prescriptions', {
                patientId,
                medicines: filledMeds,
                instructions
            });

            setMessage({ type: 'success', text: 'Prescription saved successfully!' });
            generatePDF(response.data);

            setMedicines([{ name: '', dosage: '' }]);
            setInstructions('');
        } catch (error) {
            console.error(error);
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to save prescription.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-2 mb-4">
                <FileText className="text-blue-600" />
                <h2 className="text-xl font-bold text-gray-800">New Prescription</h2>
            </div>

            {message.text && (
                <div className={`p-3 rounded mb-4 text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm text-gray-700 mb-2 font-medium">Medicines</label>

                    {medicines.map((med, index) => (
                        <div key={index} className="flex space-x-3 mb-3">
                            <input
                                type="text" placeholder="Medicine Name" required
                                value={med.name} onChange={(e) => handleMedChange(index, 'name', e.target.value)}
                                className="flex-1 border border-gray-300 rounded p-2 focus:ring-blue-500 outline-none"
                            />
                            <input
                                type="text" placeholder="Dosage (e.g., 1 tablet morning)" required
                                value={med.dosage} onChange={(e) => handleMedChange(index, 'dosage', e.target.value)}
                                className="flex-1 border border-gray-300 rounded p-2 focus:ring-blue-500 outline-none"
                            />
                            {medicines.length > 1 && (
                                <button type="button" onClick={() => removeMedicineRow(index)} className="p-2 text-red-500 hover:bg-red-50 rounded">
                                    <Trash2 size={20} />
                                </button>
                            )}
                        </div>
                    ))}

                    <button type="button" onClick={addMedicineRow} className="text-sm text-blue-600 font-medium flex items-center space-x-1 hover:text-blue-800">
                        <Plus size={16} /> <span>Add Another Medicine</span>
                    </button>
                </div>

                <div>
                    <label className="block text-sm text-gray-700 mb-2 font-medium">Doctor's Instructions</label>
                    <textarea
                        rows="3" value={instructions} onChange={e => setInstructions(e.target.value)}
                        className="w-full border border-gray-300 rounded p-2 focus:ring-blue-500 outline-none"
                        placeholder="Additional advice, dietary restrictions, next visit date..."
                    />
                </div>

                <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white rounded p-3 hover:bg-blue-700 transition font-medium flex items-center justify-center space-x-2">
                    <Download size={18} />
                    <span>{loading ? 'Saving & Generating...' : 'Save & Download PDF'}</span>
                </button>
            </form>
        </div>
    );
};

export default PrescriptionManager;
