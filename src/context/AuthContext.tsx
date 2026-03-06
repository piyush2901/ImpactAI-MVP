import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { USERS } from '../data/mockData';

interface AuthContextType {
    user: User;
    loginAs: (userId: string) => void;
    updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User>(USERS['aster']); // Default to Aster

    const loginAs = (userId: string) => {
        const newUser = Object.values(USERS).find(u => u.id === userId || u.name.toLowerCase().includes(userId.toLowerCase()));
        if (newUser) {
            setUser(newUser);
        }
    };

    const updateUser = (updates: Partial<User>) => {
        setUser(prev => ({ ...prev, ...updates }));
    };

    return (
        <AuthContext.Provider value={{ user, loginAs, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
