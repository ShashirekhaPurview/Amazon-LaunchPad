// contexts/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import ApiService from '../services/ApiService';

const AuthContext = createContext();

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
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false);

  // Check for existing session on app load
  useEffect(() => {
    const checkAuth = () => {
      try {
        if (!ApiService.isTokenExpired()) {
          const userData = ApiService.getUserData();
          if (userData) {
            setUser(userData);
            console.log('✅ User session restored:', userData.email);
          }
        } else {
          console.log('🔒 Token expired, clearing auth data');
          ApiService.clearAuthData();
          setUser(null);
        }
      } catch (error) {
        console.error('❌ Auth check failed:', error);
        ApiService.clearAuthData();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    setIsLoggingIn(true);
    setLoginError('');
    
    try {
      console.log('🔐 Starting login process for:', email);
      const response = await ApiService.login(email, password);
      
      // CRITICAL: Get user data after successful login
      const userData = ApiService.getUserData();
      console.log('📋 Retrieved user data after login:', userData);
      
      if (userData) {
        setUser(userData);
        setShouldRedirect(true); // This is the key line!
        console.log('✅ Login successful, user data set:', userData.email);
        console.log('🚀 Setting shouldRedirect to TRUE');
      } else {
        console.error('❌ User data not available after login');
        throw new Error('User data not available after login');
      }
      
      return response;
    } catch (error) {
      console.error('❌ Login failed:', error);
      setLoginError(error.message || 'Login failed. Please check your credentials.');
      setUser(null);
      setShouldRedirect(false);
      throw error;
    } finally {
      setIsLoggingIn(false);
    }
  };

  const logout = () => {
    console.log('🔐 Logging out user');
    ApiService.clearAuthData();
    setUser(null);
    setLoginError('');
    setShouldRedirect(false);
  };

  const isAuthenticated = !!user && !ApiService.isTokenExpired();
  
  // Debug logging for shouldRedirect changes
  useEffect(() => {
    console.log('🔄 shouldRedirect changed to:', shouldRedirect);
    console.log('🔄 isAuthenticated:', isAuthenticated);
    console.log('🔄 user:', user);
  }, [shouldRedirect, isAuthenticated, user]);

  const value = {
    user,
    login,
    logout,
    loading,
    loginError,
    isLoggingIn,
    shouldRedirect,
    setShouldRedirect,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
