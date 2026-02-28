import React, { useState } from 'react';
import api from '../services/api';

const PatientRegistration = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'Male',
        contact: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await api.post('/patients', {
                ...formData,
                age: parseInt(formData.age),
            });
            setMessage({ type: 'success', text: `Patient ${response.data.name} registered successfully!` });
            setFormData({ name: '', age: '', gender: 'Male', contact: '' });
        } catch (error) {
            console.error(error);
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to register patient.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-2xl mx-auto my-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Register New Patient</h2>

            {message.text && (
                <div className={`p-3 rounded mb-4 text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text" name="name" value={formData.name} onChange={handleChange} required
                            className="w-full border border-gray-300 rounded p-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Age</label>
                        <input
                            type="number" name="age" value={formData.age} onChange={handleChange} required min="0" max="120"
                            className="w-full border border-gray-300 rounded p-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Gender</label>
                        <select name="gender" value={formData.gender} onChange={handleChange} className="w-full border border-gray-300 rounded p-2 focus:ring-blue-500 outline-none">
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Contact Details</label>
                        <input
                            type="text" name="contact" value={formData.contact} onChange={handleChange} required placeholder="Phone / Email"
                            className="w-full border border-gray-300 rounded p-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                </div>
                <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white rounded p-2 hover:bg-blue-700 transition font-medium">
                    {loading ? 'Processing...' : 'Register Patient'}
                </button>
            </form>
        </div>
    );
};

export default PatientRegistration;
