'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface User {
  email: string;
  role: 'admin' | 'customer';
  name?: string;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (email: string, password: string, role: 'admin' | 'customer') => { success: boolean; error?: string };
  logout: () => void;
}

const ADMIN_EMAIL = 'admin@electroex.com';
const ADMIN_PASSWORD = 'admin123';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem('electroex_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('electroex_user');
      }
    }
  }, []);

  const login = useCallback(
    (email: string, password: string, role: 'admin' | 'customer'): { success: boolean; error?: string } => {
      if (role === 'admin') {
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          const u: User = { email, role: 'admin', name: 'Admin' };
          setUser(u);
          localStorage.setItem('electroex_user', JSON.stringify(u));
          return { success: true };
        }
        return { success: false, error: 'Invalid admin credentials' };
      }

      // Customer login — accept any email/password
      if (!email || !password) {
        return { success: false, error: 'Please enter email and password' };
      }
      const u: User = { email, role: 'customer', name: email.split('@')[0] };
      setUser(u);
      localStorage.setItem('electroex_user', JSON.stringify(u));

      // Store customer in registry
      const customers = JSON.parse(localStorage.getItem('electroex_customers') || '[]');
      if (!customers.find((c: { email: string }) => c.email === email)) {
        customers.push({ email, password, name: u.name });
        localStorage.setItem('electroex_customers', JSON.stringify(customers));
      }
      return { success: true };
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('electroex_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user: mounted ? user : null, isAdmin: mounted ? user?.role === 'admin' : false, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
