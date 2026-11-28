import { useState, useEffect } from 'react';

const AUTH_STORAGE_KEY = 'khetsathi_auth';
const PHONE_STORAGE_KEY = 'khetsathi_phone';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    // Check if auth key exists in localStorage
    return localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
  });

  const [userPhone, setUserPhone] = useState<string>(() => {
    return localStorage.getItem(PHONE_STORAGE_KEY) || '+91 98765 43210';
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(localStorage.getItem(AUTH_STORAGE_KEY) === 'true');
      setUserPhone(localStorage.getItem(PHONE_STORAGE_KEY) || '+91 98765 43210');
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = (phone: string) => {
    localStorage.setItem(AUTH_STORAGE_KEY, 'true');
    localStorage.setItem(PHONE_STORAGE_KEY, phone);
    setIsAuthenticated(true);
    setUserPhone(phone);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(PHONE_STORAGE_KEY);
    setIsAuthenticated(false);
  };

  return {
    isAuthenticated,
    userPhone,
    login,
    logout,
  };
}
