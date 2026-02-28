import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';
import Cookies from 'js-cookie';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const userInfoString = Cookies.get('userInfo');
        if (userInfoString) {
            try {
                const userInfo = JSON.parse(userInfoString);
                setUser(userInfo);
            } catch (e) {
                Cookies.remove('userInfo');
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            setUser(response.data);
            Cookies.set('userInfo', JSON.stringify(response.data), { expires: 30 }); // 30 days
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Login failed';
        }
    };

    const register = async (name, email, password, role, subscriptionPlan) => {
        try {
            const response = await api.post('/auth/register', { name, email, password, role, subscriptionPlan });
            setUser(response.data);
            Cookies.set('userInfo', JSON.stringify(response.data), { expires: 30 });
            return response.data;
        } catch (error) {
            throw error.response?.data?.message || 'Registration failed';
        }
    };

    const logout = () => {
        setUser(null);
        Cookies.remove('userInfo');
    };

    if (loading) return <div>Loading Auth...</div>;

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
