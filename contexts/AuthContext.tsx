import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiLogin, apiSignup, apiLogout } from '@/services/api';
import { storage } from '@/services/storage';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/ToastProvider';
import { useLocalization } from '@/localization/LocalizationProvider';

interface User {
  id: string;
  name: string;
  phone: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (phone: string, password: string) => Promise<void>;
  loginWithOtp: (phone: string, otp: string) => Promise<void>;
  signup: (userData: any, imageUri?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
   const { showToast } = useToast();
   const { t} = useLocalization();

  useEffect(() => {
    checkAuth();
  }, []);

  // ---------------- CHECK AUTH ----------------
  const checkAuth = async () => {
    try {
      const token = await storage.getItem('authToken');

      if (token) {
        const userData = await storage.getItem('userData');

        if (userData) {
          setUser(JSON.parse(userData));
        }
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- LOGIN ----------------
  const login = async (phone: string, password: string) => {
    setIsLoading(true);
    try {
      const { token, user } = await apiLogin(phone, password);

      await storage.setItem('authToken', token);
      await storage.setItem('userData', JSON.stringify(user));

      setUser(user);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- OTP LOGIN ----------------
  const loginWithOtp = async (phone: string, otp: string) => {
    setIsLoading(true);
    try {
      const { token, user } = await apiLogin(phone, otp, true);

      await storage.setItem('authToken', token);
      await storage.setItem('userData', JSON.stringify(user));

      setUser(user);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- SIGNUP ----------------
  const signup = async (userData: any, imageUri?: string) => {
    setIsLoading(true);
    try {
      const { token, user: newUser } = await apiSignup(userData, imageUri);

      console.log('Signup success:', newUser);

      await storage.setItem('authToken', token);
      await storage.setItem('userData', JSON.stringify(newUser));

      setUser(newUser);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- LOGOUT ----------------
  const logout = async () => {
    setIsLoading(true);
    try {
      await apiLogout();

      await storage.removeItem('authToken');
      await storage.removeItem('userData');

      setUser(null);
      router.replace('/')
      showToast(t('profile.loggedOutSuccess'), 'error');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        loginWithOtp,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};