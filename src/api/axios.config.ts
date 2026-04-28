import axios, { InternalAxiosRequestConfig } from 'axios';
import { api } from '../../config';

// Token storage utilities
let accessToken: string | null = null;
let refreshToken: string | null = null;

export const tokenManager = {
  setTokens: (access: string, refresh: string) => {
    accessToken = access;
    refreshToken = refresh;
  },
  getAccessToken: () => accessToken,
  getRefreshToken: () => refreshToken,
  clearTokens: () => {
    accessToken = null;
    refreshToken = null;
  },
};

export const axiosInstance = axios.create({
  baseURL: api.url,
});

// Request interceptor - Add auth token and custom headers
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add Authorization header if token exists and not already set
    if (accessToken && !config.headers['Authorization']) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }

    // Ensure default headers are set
    if (!config.headers['Accept']) {
      config.headers['Accept'] = 'application/json';
    }
    if (!config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json';
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle token refresh on 401
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if error is 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry && refreshToken) {
      originalRequest._retry = true;

      try {
        return Promise.reject(error);
      } catch (refreshError) {
        // Refresh failed - clear tokens and reject
        tokenManager.clearTokens();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
