import { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = authAPI.getCurrentUser();
        const token = localStorage.getItem('token');

        // Only consider the user logged in if BOTH the user data and token exist
        if (storedUser && token) {
            setUser(storedUser);
        } else {
            // Clean up any partial data
            authAPI.logout();
            setUser(null);
        }
        setLoading(false);
    }, []);

    const login = async (credentials) => {
        const response = await authAPI.login(credentials);
        setUser(response.data.user);
        return response;
    };

    const register = async (userData) => {
        const response = await authAPI.register(userData);
        setUser(response.data.user);
        return response;
    };

    const logout = () => {
        authAPI.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
