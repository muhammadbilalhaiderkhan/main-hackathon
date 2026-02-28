import React, { useEffect, useState } from 'react';
import api from '../services/api';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const AdminDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await api.get('/analytics');
                setData(response.data);
            } catch (error) {
                console.error('Failed to fetch analytics', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return <div className="p-8">Loading Analytics...</div>;
    if (!data) return <div className="p-8 text-red-600">Failed to load analytics</div>;

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const chartData = data.monthlyAppointments.map(item => ({
        name: monthNames[item._id - 1] || 'Unknown',
        Appointments: item.count
    }));

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
                <p className="text-gray-500">Clinic Overview & Analytics</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Total Patients</p>
                    <p className="text-3xl font-bold text-gray-800">{data.totalPatients}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Total Doctors</p>
                    <p className="text-3xl font-bold text-gray-800">{data.totalDoctors}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Estimated Revenue (Month)</p>
                    <p className="text-3xl font-bold text-green-600">${data.simulatedRevenue}</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Appointments Overview</h3>
                <ResponsiveContainer width="100%" height="80%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="Appointments" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Most Common Diagnosis</h3>
                <ul className="space-y-3">
                    {data.commonDiagnosis.map((item, idx) => (
                        <li key={idx} className="flex justify-between border-b pb-2 last:border-0 text-sm hover:bg-gray-50 p-2 rounded">
                            <span className="text-gray-700 font-medium truncate w-[70%]">{item._id}</span>
                            <span className="text-gray-500 font-bold bg-blue-100 px-3 rounded-full text-blue-700">{item.count}</span>
                        </li>
                    ))}
                    {data.commonDiagnosis.length === 0 && <p className="text-gray-500 text-sm">No diagnosis logged yet.</p>}
                </ul>
            </div>
        </div>
    );
};

export default AdminDashboard;
