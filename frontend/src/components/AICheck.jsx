import React, { useState } from 'react';
import api from '../services/api';
import { Sparkles } from 'lucide-react';

const AICheck = () => {
    const [symptoms, setSymptoms] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('Male');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleCheck = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);

        try {
            const response = await api.post('/ai/symptom-checker', {
                symptoms,
                age: parseInt(age),
                gender
            });

            if (response.data.success) {
                setResult(response.data.data);
            } else {
                // Fallback hit
                setResult(response.data.fallbackData);
                setError(response.data.message);
            }

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to connect to AI service. Please upgrade to Pro.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100 mt-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles size={100} className="text-blue-500" />
            </div>

            <div className="flex items-center space-x-2 mb-4 relative z-10">
                <Sparkles className="text-blue-500" />
                <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Smart Symptom Checker</h2>
            </div>

            <form onSubmit={handleCheck} className="space-y-4 relative z-10">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Patient Age</label>
                        <input type="number" value={age} onChange={e => setAge(e.target.value)} required className="w-full border border-gray-300 rounded p-2" />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Gender</label>
                        <select value={gender} onChange={e => setGender(e.target.value)} className="w-full border border-gray-300 rounded p-2">
                            <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm text-gray-700 mb-1">Reported Symptoms</label>
                    <textarea
                        required
                        rows="3"
                        value={symptoms}
                        onChange={e => setSymptoms(e.target.value)}
                        className="w-full border border-gray-300 rounded p-2"
                        placeholder="E.g., High fever for 3 days, dry cough, body ache."
                    />
                </div>
                <button disabled={loading} type="submit" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded shadow hover:opacity-90 font-medium">
                    {loading ? 'Analyzing...' : 'Analyze Symptoms'}
                </button>
            </form>

            {error && (
                <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 border border-yellow-200 rounded text-sm mb-4">
                    {error}
                </div>
            )}

            {result && (
                <div className="mt-6 border-t border-gray-100 pt-4">
                    <h3 className="font-bold text-gray-800 mb-2">AI Diagnosis Suggestions</h3>
                    <div className="flex space-x-2 text-sm mb-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${result.riskLevel === 'High' ? 'bg-red-100 text-red-700' :
                                result.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                            }`}>Risk: {result.riskLevel}</span>
                    </div>

                    <div className="mb-4">
                        <p className="text-sm font-semibold text-gray-700">Possible Conditions:</p>
                        <ul className="list-disc pl-5 text-sm text-gray-600 mt-1">
                            {result.possibleConditions.map((cond, i) => <li key={i}>{cond}</li>)}
                        </ul>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-gray-700">Suggested Tests:</p>
                        <ul className="list-disc pl-5 text-sm text-gray-600 mt-1">
                            {result.suggestedTests.map((test, i) => <li key={i}>{test}</li>)}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AICheck;
