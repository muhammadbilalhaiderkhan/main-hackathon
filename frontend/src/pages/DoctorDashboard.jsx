import api from '../services/api';
import { Activity, Clock, FileText } from 'lucide-react';
import AICheck from '../components/AICheck';

const DoctorDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await api.get('/analytics');
                setData(response.data);
            } catch (error) {
                console.error('Failed to fetch stats', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return <div className="p-8">Loading Dashboard...</div>;
    if (!data) return <div className="p-8 text-red-600">Failed to load Dashboard data</div>;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Doctor Dashboard</h1>
                <p className="text-gray-500">Welcome back! Here's your overview.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Today's Appointments</p>
                        <p className="text-2xl font-bold text-gray-800">{data.dailyAppointments}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-3 bg-green-100 rounded-full text-green-600">
                        <Activity size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Total Patients Seen</p>
                        <p className="text-2xl font-bold text-gray-800">{data.monthlyAppointments}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-3 bg-purple-100 rounded-full text-purple-600">
                        <FileText size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Prescriptions Given</p>
                        <p className="text-2xl font-bold text-gray-800">{data.prescriptionCount}</p>
                    </div>
                </div>
            </div>

            {/* Real app would have a recent appointments list here */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
                <div className="flex gap-4">
                    <button className="bg-gray-100 text-gray-800 px-4 py-2 rounded border border-gray-300 hover:bg-gray-200 transition">View Daily Schedule</button>
                    <button className="bg-blue-50 text-blue-600 px-4 py-2 rounded border border-blue-200 hover:bg-blue-100 transition">Write Prescription</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AICheck />

                {/* Prescription tool stub - in a real app this would likely trigger from a specific patient appointment view */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 opacity-50 relative pointer-events-none">
                    <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10 rounded-xl">
                        <p className="text-gray-800 font-medium bg-white px-4 py-2 rounded shadow">Please select a patient appointment to write prescription.</p>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Prescription Manager</h3>
                    <div className="h-64 bg-gray-50 rounded border border-dashed border-gray-300"></div>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
