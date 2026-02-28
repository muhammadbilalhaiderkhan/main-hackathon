import axios from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Update if proxy changes
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to automatically add the token
api.interceptors.request.use(
    (config) => {
        const userInfoString = Cookies.get('userInfo');
        if (userInfoString) {
            try {
                const userInfo = JSON.parse(userInfoString);
                if (userInfo.token) {
                    config.headers.Authorization = `Bearer ${userInfo.token}`;
                }
            } catch (e) {
                console.error('Failed to parse user info', e);
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
