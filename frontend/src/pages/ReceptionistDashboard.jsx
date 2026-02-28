import React, { useState } from 'react';
import { UserPlus, CalendarPlus } from 'lucide-react';
import PatientRegistration from '../components/PatientRegistration';

const ReceptionistDashboard = () => {
    const [showRegistration, setShowRegistration] = useState(false);
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Reception Desk</h1>
                <p className="text-gray-500">Manage Patients and Appointments</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div
                    onClick={() => setShowRegistration(!showRegistration)}
                    className="bg-white p-6 rounded-xl shadow-sm border border-blue-200 cursor-pointer hover:shadow-md transition bg-blue-50/50"
                >
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="p-3 bg-blue-100 rounded-full text-blue-600"><UserPlus size={24} /></div>
                        <h3 className="text-lg font-semibold text-gray-800">Register New Patient {showRegistration ? '(Hide)' : ''}</h3>
                    </div>
                    <p className="text-sm text-gray-500">Create a new profile for a walk-in or new caller.</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="p-3 bg-green-100 rounded-full text-green-600"><CalendarPlus size={24} /></div>
                        <h3 className="text-lg font-semibold text-gray-800">Book Appointment</h3>
                    </div>
                    <p className="text-sm text-gray-500">Schedule an appointment for an existing patient.</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Today's Pending Appointments</h3>
                <p className="text-sm text-gray-500">No pending appointments.</p>
            </div>

            {showRegistration && (
                <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                    <PatientRegistration />
                </div>
            )}
        </div>
    );
};

export default ReceptionistDashboard;
