//like this ---> src/contexts/AuthContext.js
import { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from './api';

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
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is logged in on app start
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (token) {
        setIsAuthenticated(true);
        // Optionally decode token to retrieve user info here
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('authToken');
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      setLoading(true);

      // Decide which endpoint to call based on provided identifier
      let axiosRes;
      if (credentials.email) {
        axiosRes = await authAPI.loginEmail(credentials);
      } else if (credentials.phone) {
        axiosRes = await authAPI.loginPhone(credentials);
      }
      const { token } = axiosRes.data || {};
      const messageFromApi = axiosRes.data?.message;

      

      if (token) {
        localStorage.setItem('authToken', token);
        // we don’t receive user object with token, but you can decode if needed
        setUser(null);
        setIsAuthenticated(true);
        return { success: true, message: 'Login successful' };
      }

      return { success: false, message: messageFromApi || 'Login failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error occurred',
      };
    } finally {
      setLoading(false);
    }
  };



  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    checkAuthStatus,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};