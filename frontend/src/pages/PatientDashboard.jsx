import React from 'react';

const PatientDashboard = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">My Health Portal</h1>
                <p className="text-gray-500">View your history, prescriptions, and upcoming appointments.</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex justify-between items-center shadow-sm">
                <div>
                    <h3 className="font-semibold text-blue-900">Need to see a doctor?</h3>
                    <p className="text-sm text-blue-700">Book your next appointment online quickly.</p>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                    Request Appointment
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Upcoming Appointments</h3>
                    <p className="text-sm text-gray-500 py-4 text-center">You have no upcoming appointments.</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Recent Prescriptions</h3>
                    <p className="text-sm text-gray-500 py-4 text-center">No prescriptions on file.</p>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
