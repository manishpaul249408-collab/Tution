import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from '../lib/axios';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // On mount, check if token exists in localStorage and restore session
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('auth_token');
            if (token) {
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                try {
                    const response = await axios.get('/api/user');
                    setUser(response.data);
                } catch (error) {
                    // Token expired or invalid
                    localStorage.removeItem('auth_token');
                    delete axios.defaults.headers.common['Authorization'];
                    setUser(null);
                }
            }
            setLoading(false);
        };

        checkAuth();
    }, []);

    const login = async (email, password) => {
        try {
            const response = await axios.post('/api/login', { email, password });
            const { user: userData, token } = response.data;
            
            // Save token and set header
            localStorage.setItem('auth_token', token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            
            setUser(userData);
            return { success: true };
        } catch (error) {
            console.error('Login error:', error);
            const msg = error.response?.data?.message || error.response?.data?.errors?.email?.[0] || 'Login failed.';
            return { success: false, message: msg };
        }
    };

    const register = async (userData) => {
        try {
            const response = await axios.post('/api/register', userData);
            const { user: newUser, token } = response.data;
            
            // Save token and set header
            localStorage.setItem('auth_token', token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            
            setUser(newUser);
            return { success: true };
        } catch (error) {
            console.error('Register error:', error);
            const msg = error.response?.data?.message || 'Registration failed.';
            return { success: false, message: msg };
        }
    };

    const logout = async () => {
        try {
            await axios.post('/api/logout');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('auth_token');
            delete axios.defaults.headers.common['Authorization'];
            setUser(null);
        }
    };

    const value = {
        user,
        login,
        register,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
