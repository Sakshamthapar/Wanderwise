import React, { createContext, useState, useEffect, ReactNode } from 'react';
import apiClient from '../services/apiClient';
import { API_ENDPOINTS } from '../constants';

export interface UserProfile {
  id: string;
  email: string;
  username: string;
  created_at: string;
}

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: UserProfile) => void;
  logout: () => void;
  fetchCurrentUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchCurrentUser = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get<UserProfile>(API_ENDPOINTS.AUTH.ME);
      setUser(response.data);
    } catch (err) {
      console.error('Failed to restore user authentication session:', err);
      logout();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('ww_access_token');
    if (storedToken) {
      setToken(storedToken);
      // Fetch details of user
      fetchCurrentUser();
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = (accessToken: string, profile: UserProfile) => {
    localStorage.setItem('ww_access_token', accessToken);
    setToken(accessToken);
    setUser(profile);
  };

  const logout = () => {
    localStorage.removeItem('ww_access_token');
    localStorage.removeItem('ww_refresh_token');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    isLoading,
    login,
    logout,
    fetchCurrentUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
