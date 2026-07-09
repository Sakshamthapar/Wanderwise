import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL } from '../constants';

export interface ApiErrorResponse {
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
}

// Create central Axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 15000, // 15s timeout
});

// Request interceptor to attach JWT Token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('ww_access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally (Rate limiting, authentication expired)
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorResponse>) => {
    // Check if error is 401 Unauthorized (Auth token expired)
    if (error.response?.status === 401) {
      localStorage.removeItem('ww_access_token');
      localStorage.removeItem('ww_refresh_token');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login?expired=true';
      }
    }

    // Rate Limiting (429 Too Many Requests)
    if (error.response?.status === 429) {
      console.warn('Rate limit exceeded. Too many requests. Please try again later.');
    }

    // Format final API exception details
    const detail = (error.response?.data as any)?.detail;
    const errorMessage = typeof detail === 'string'
      ? detail
      : (Array.isArray(detail) && detail[0]?.msg)
        ? detail[0].msg
        : error.response?.data?.message || 'An unexpected error occurred. Please try again.';

    const formattedError = {
      message: errorMessage,
      status: error.response?.status,
      data: error.response?.data,
    };

    return Promise.reject(formattedError);
  }
);

export default apiClient;
