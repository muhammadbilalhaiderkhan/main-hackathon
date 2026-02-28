import React, { useContext } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import {
    Users, Calendar, FileText, Activity,
    LogOut, HeartPulse, PieChart
} from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getNavItems = () => {
        const role = user?.role;
        let items = [];

        if (role === 'admin') {
            items.push({ name: 'Dashboard', path: '/admin', icon: <PieChart size={20} /> });
            items.push({ name: 'Users', path: '/admin/users', icon: <Users size={20} /> });
        } else if (role === 'doctor') {
            items.push({ name: 'Dashboard', path: '/doctor', icon: <Activity size={20} /> });
            items.push({ name: 'Appointments', path: '/doctor/appointments', icon: <Calendar size={20} /> });
            items.push({ name: 'Patients', path: '/doctor/patients', icon: <Users size={20} /> });
        } else if (role === 'receptionist') {
            items.push({ name: 'Dashboard', path: '/receptionist', icon: <Calendar size={20} /> });
            items.push({ name: 'Patients', path: '/receptionist/patients', icon: <Users size={20} /> });
        } else if (role === 'patient') {
            items.push({ name: 'Dashboard', path: '/patient', icon: <Activity size={20} /> });
            items.push({ name: 'My History', path: '/patient/history', icon: <FileText size={20} /> });
        }
        return items;
    };

    const navItems = getNavItems();

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
                <div className="p-6 flex items-center space-x-3 border-b border-gray-100">
                    <HeartPulse className="text-blue-600 h-8 w-8" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Cura AI</span>
                </div>

                <div className="flex-1 overflow-y-auto py-4">
                    <ul className="space-y-1 px-3">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <NavLink
                                    to={item.path}
                                    end={item.path.split('/').length <= 2}
                                    className={({ isActive }) =>
                                        `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                            ? 'bg-blue-50 text-blue-700 font-medium'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`
                                    }
                                >
                                    {item.icon}
                                    <span>{item.name}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center space-x-3 mb-4 px-2">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold uppercase">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 capitalize">{user?.role} • {user?.subscriptionPlan}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center justify-center space-x-2 bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors"
                    >
                        <LogOut size={18} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto bg-gray-50 p-8">
                <Outlet />
            </div>
        </div>
    );
};

export default Sidebar;
