import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverPayload = error.response?.data;
    const formattedError = new Error(
      serverPayload?.message || error.message || 'Unable to connect to the server.'
    );
    formattedError.status = error.response?.status;
    formattedError.errors = serverPayload?.errors || null;
    return Promise.reject(formattedError);
  }
);
