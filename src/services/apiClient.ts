import axios, { type AxiosError } from 'axios';
import { quickMartMockAdapter } from './mockAdapter';

export const apiClient = axios.create({
  baseURL: 'https://api.quickmart.local/v1',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  adapter: quickMartMockAdapter,
});

apiClient.interceptors.response.use(
  response => response,
  (error: AxiosError<{ message?: string }>) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected network error occurred.';
    return Promise.reject(new Error(message));
  },
);
