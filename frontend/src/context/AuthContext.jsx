import { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    const token =
      localStorage.getItem('tripdiary_token') || sessionStorage.getItem('tripdiary_token');
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await authAPI.getMe();
      setUser(data.user);
    } catch (err) {
      localStorage.removeItem('tripdiary_token');
      sessionStorage.removeItem('tripdiary_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const persistToken = (token, rememberMe = true) => {
    localStorage.removeItem('tripdiary_token');
    sessionStorage.removeItem('tripdiary_token');
    if (rememberMe) {
      localStorage.setItem('tripdiary_token', token);
    } else {
      sessionStorage.setItem('tripdiary_token', token);
    }
  };

  const login = async (credentials, rememberMe = true) => {
    const { data } = await authAPI.login(credentials);
    persistToken(data.token, rememberMe);
    setUser(data.user);
    toast.success(data.message || 'Logged in successfully!');
    return data.user;
  };

  const register = async (formData) => {
    const { data } = await authAPI.register(formData);
    persistToken(data.token, true);
    setUser(data.user);
    toast.success(data.message || 'Account created!');
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('tripdiary_token');
    sessionStorage.removeItem('tripdiary_token');
    setUser(null);
    toast.success('You have been logged out safely.');
  };

  const refreshUser = async () => {
    try {
      const { data } = await authAPI.getMe();
      setUser(data.user);
    } catch (err) {
      console.error('Failed to refresh user:', err);
    }
  };

  const toggleWishlist = async (destinationId) => {
    if (!user) {
      toast.error('Please login to save destinations to your wishlist.');
      return false;
    }
    try {
      const { data } = await authAPI.toggleWishlist(destinationId);
      setUser((prev) => (prev ? { ...prev, wishlist: data.wishlist } : prev));
      toast.success(data.message);
      return data.added;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update wishlist');
      return false;
    }
  };

  const isInWishlist = (destinationId) => {
    if (!user || !user.wishlist) return false;
    return user.wishlist.some((item) => (item._id || item) === destinationId);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        refreshUser,
        setUser,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
