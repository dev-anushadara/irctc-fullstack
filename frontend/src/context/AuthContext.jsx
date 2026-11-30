import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('irctc_access_token');
      const savedUser = localStorage.getItem('irctc_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      if (token) {
        try {
          const res = await api.get('/auth/profile/');
          setUser(res.data);
          localStorage.setItem('irctc_user', JSON.stringify(res.data));
        } catch {
          localStorage.removeItem('irctc_access_token');
          localStorage.removeItem('irctc_refresh_token');
          localStorage.removeItem('irctc_user');
          setUser(null);
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login/', { email, password });
      const { access, refresh, user: userData } = res.data;
      localStorage.setItem('irctc_access_token', access);
      localStorage.setItem('irctc_refresh_token', refresh);
      localStorage.setItem('irctc_user', JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.error ||
        'Invalid email or password.';
      return { success: false, message: msg };
    }
  };

  const register = async (userData) => {
    try {
      const res = await api.post('/auth/register/', {
        name: userData.name,
        email: userData.email,
        phone: userData.phone || '',
        password: userData.password,
      });
      const { tokens, user: createdUser } = res.data;
      localStorage.setItem('irctc_access_token', tokens.access);
      localStorage.setItem('irctc_refresh_token', tokens.refresh);
      localStorage.setItem('irctc_user', JSON.stringify(createdUser));
      setUser(createdUser);
      return { success: true };
    } catch (err) {
      const data = err.response?.data;
      let msg = 'Registration failed. Please try again.';
      if (data?.email) msg = Array.isArray(data.email) ? data.email[0] : data.email;
      else if (data?.password) msg = Array.isArray(data.password) ? data.password[0] : data.password;
      else if (data?.detail) msg = data.detail;
      return { success: false, message: msg };
    }
  };

  const logout = async () => {
    const refresh = localStorage.getItem('irctc_refresh_token');
    try {
      if (refresh) {
        await api.post('/auth/logout/', { refresh });
      }
    } catch {
      // Ignore logout API errors
    } finally {
      setUser(null);
      localStorage.removeItem('irctc_access_token');
      localStorage.removeItem('irctc_refresh_token');
      localStorage.removeItem('irctc_user');
    }
  };

  const updateProfile = async (updates) => {
    try {
      const res = await api.put('/auth/profile/', updates);
      setUser(res.data);
      localStorage.setItem('irctc_user', JSON.stringify(res.data));
      return { success: true, user: res.data };
    } catch {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('irctc_user', JSON.stringify(updatedUser));
      return { success: false };
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
