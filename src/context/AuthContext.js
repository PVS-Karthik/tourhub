import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiRequest } from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('tourhub_token') || '');
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('tourhub_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(Boolean(token));

  const saveSession = (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem('tourhub_token', nextToken);
    localStorage.setItem('tourhub_user', JSON.stringify(nextUser));
  };

  const logout = useCallback(() => {
    setToken('');
    setUser(null);
    localStorage.removeItem('tourhub_token');
    localStorage.removeItem('tourhub_user');
  }, []);

  useEffect(() => {
    let active = true;
    if (!token) {
      setLoading(false);
      return undefined;
    }
    apiRequest('/api/auth/me', { token })
      .then((res) => {
        if (active && res?.user) {
          setUser(res.user);
          localStorage.setItem('tourhub_user', JSON.stringify(res.user));
        }
      })
      .catch(() => {
        if (active) logout();
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token, logout]);

  const login = async (email, password) => {
    const res = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password },
      token: '',
    });
    saveSession(res.token, res.user);
    return res.user;
  };

  const register = async (name, email, password) => {
    const res = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: { name, email, password },
      token: '',
    });
    saveSession(res.token, res.user);
    return res.user;
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
