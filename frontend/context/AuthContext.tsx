import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getMe, logout as authLogout } from '../services/authService';

interface AuthContextType {
    isAuthenticated: boolean;
    setIsAuthenticated: (val: boolean) => void;
    logout: () => void;
    checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const logout = () => {
        authLogout();
        setIsAuthenticated(false);
    };

    const checkAuth = async () => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                await getMe(token);
                setIsAuthenticated(true);
            } catch {
                localStorage.removeItem('token');
                setIsAuthenticated(false);
            }
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated, logout, checkAuth }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
