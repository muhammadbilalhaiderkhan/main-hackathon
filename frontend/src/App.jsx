import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import ReceptionistDashboard from './pages/ReceptionistDashboard';
import PatientDashboard from './pages/PatientDashboard';

// Placeholder empty components to prevent errors until they are implemented
const Placeholder = ({ title }) => <div className="p-8"><h1>{title}</h1></div>;

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><Sidebar /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<Placeholder title="Manage Users" />} />
          </Route>

          {/* Doctor Routes */}
          <Route path="/doctor" element={<ProtectedRoute allowedRoles={['doctor']}><Sidebar /></ProtectedRoute>}>
            <Route index element={<DoctorDashboard />} />
            <Route path="appointments" element={<Placeholder title="Appointments" />} />
            <Route path="patients" element={<Placeholder title="Patients" />} />
          </Route>

          {/* Receptionist Routes */}
          <Route path="/receptionist" element={<ProtectedRoute allowedRoles={['receptionist']}><Sidebar /></ProtectedRoute>}>
            <Route index element={<ReceptionistDashboard />} />
            <Route path="patients" element={<Placeholder title="Manage Patients" />} />
          </Route>

          {/* Patient Routes */}
          <Route path="/patient" element={<ProtectedRoute allowedRoles={['patient']}><Sidebar /></ProtectedRoute>}>
            <Route index element={<PatientDashboard />} />
            <Route path="history" element={<Placeholder title="Medical History" />} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
