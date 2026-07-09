import apiClient from './apiClient';
import { API_ENDPOINTS } from '../constants';
import { UserProfile } from '../context/AuthContext';

export interface RegisterPayload {
  username: string;
  email: string;
  password?: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export const authService = {
  /**
   * Submits user registration payload to API database.
   */
  register: async (payload: RegisterPayload): Promise<UserProfile> => {
    const response = await apiClient.post<UserProfile>(API_ENDPOINTS.AUTH.REGISTER, payload);
    return response.data;
  },

  /**
   * Submits OAuth2 login credentials, returning bearer access token.
   */
  login: async (username: string, password: string): Promise<TokenResponse> => {
    // OAuth2PasswordRequestForm uses application/x-www-form-urlencoded
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);

    const response = await apiClient.post<TokenResponse>(API_ENDPOINTS.AUTH.LOGIN, formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return response.data;
  },

  /**
   * Fetches currently active logged-in user profile details.
   */
  getCurrentUser: async (): Promise<UserProfile> => {
    const response = await apiClient.get<UserProfile>(API_ENDPOINTS.AUTH.ME);
    return response.data;
  },

  /**
   * Triggers forgot-password recovery link generation email.
   */
  forgotPassword: async (email: string): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(
      `${API_ENDPOINTS.AUTH.LOGIN.replace('/login', '')}/forgot-password`,
      { email }
    );
    return response.data;
  },

  /**
   * Resets password to a new value using the valid token.
   */
  resetPassword: async (token: string, newPassword: string): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(
      `${API_ENDPOINTS.AUTH.LOGIN.replace('/login', '')}/reset-password`,
      { token, new_password: newPassword }
    );
    return response.data;
  },

  /**
   * Triggers email confirmation verification.
   */
  verifyEmail: async (token: string): Promise<{ message: string }> => {
    const response = await apiClient.get<{ message: string }>(
      `${API_ENDPOINTS.AUTH.LOGIN.replace('/login', '')}/verify-email?token=${token}`
    );
    return response.data;
  },
};

export default authService;
