import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user } = useContext(AuthContext);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to their default dashboard if unauthorized
        switch (user.role) {
            case 'admin': return <Navigate to="/admin" replace />;
            case 'doctor': return <Navigate to="/doctor" replace />;
            case 'receptionist': return <Navigate to="/receptionist" replace />;
            case 'patient': return <Navigate to="/patient" replace />;
            default: return <Navigate to="/login" replace />;
        }
    }

    return children;
};

export default ProtectedRoute;
