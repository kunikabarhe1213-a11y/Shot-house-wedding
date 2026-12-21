import { apiClient } from './api';

export const bookingService = {
  async createBooking(payload) {
    const response = await apiClient.post('/bookings', payload);
    return response.data;
  },

  async getBookings(params = {}) {
    const response = await apiClient.get('/bookings', { params });
    return response.data;
  },

  async getBookingById(idOrRef) {
    const response = await apiClient.get(`/bookings/${encodeURIComponent(idOrRef)}`);
    return response.data;
  },

  async healthCheck() {
    const response = await apiClient.get('/health');
    return response.data;
  },
};
