'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '@/types';
import { apiLogin, apiSignup } from '@/lib/api';

interface UserContextType {
  user: User | null;
  isInitialized: boolean;
  /** Returns error message string on failure, null on success */
  login: (email: string, password: string) => Promise<string | null>;
  /** Returns error message string on failure, null on success */
  signup: (name: string, email: string, password: string) => Promise<string | null>;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('amazonx_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved) as User);
      } catch {
        localStorage.removeItem('amazonx_user');
      }
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('amazonx_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('amazonx_user');
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<string | null> => {
    const result = await apiLogin(email, password);
    if (!result) return 'Invalid email or password.';
    setUser({ id: String(result.id), name: result.name, email: result.email });
    return null;
  };

  const signup = async (name: string, email: string, password: string): Promise<string | null> => {
    const result = await apiSignup(name, email, password);
    if (!result) return 'Signup failed. Please try again.';
    setUser({ id: String(result.id), name: result.name, email: result.email });
    return null;
  };

  const logout = () => setUser(null);

  return (
    <UserContext.Provider value={{ user, isInitialized, login, signup, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};