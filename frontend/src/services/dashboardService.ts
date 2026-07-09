import apiClient from './apiClient';
import { API_BASE_URL } from '../constants';

export interface DashboardStats {
  trips_planned: number;
  countries_explored: number;
  saved_places: number;
  ai_itineraries: number;
  travel_days: number;
  budget_saved: string;
}

export interface UserTrip {
  id: number;
  user_id: number;
  destination: string;
  start_date: string;
  countdown_days: number;
  weather: string;
  budget: string;
  status: string;
  progress: number;
}

export interface TravelDNA {
  id: number;
  user_id: number;
  adventure: boolean;
  luxury: boolean;
  food: boolean;
  nature: boolean;
  history: boolean;
  nightlife: boolean;
  shopping: boolean;
  photography: boolean;
  budget_pref: string;
  pace_pref: string;
  climate_pref: string;
}

export interface TravelNotification {
  id: number;
  user_id: number;
  title: string;
  message: string;
  category: string;
  is_read: boolean;
}

export const dashboardService = {
  /**
   * Fetches dashboard statistial summary totals.
   */
  getStats: async (): Promise<DashboardStats> => {
    const response = await apiClient.get<DashboardStats>(`${API_BASE_URL}/api/dashboard/stats`);
    return response.data;
  },

  /**
   * Fetches active user scheduled trips.
   */
  getTrips: async (): Promise<UserTrip[]> => {
    const response = await apiClient.get<UserTrip[]>(`${API_BASE_URL}/api/dashboard/trips`);
    return response.data;
  },

  /**
   * Fetches active user Travel DNA preferences toggles.
   */
  getTravelDNA: async (): Promise<TravelDNA> => {
    const response = await apiClient.get<TravelDNA>(`${API_BASE_URL}/api/dashboard/dna`);
    return response.data;
  },

  /**
   * Updates user's Travel DNA preferences toggles.
   */
  updateTravelDNA: async (data: Partial<Omit<TravelDNA, 'id' | 'user_id'>>): Promise<TravelDNA> => {
    const response = await apiClient.put<TravelDNA>(`${API_BASE_URL}/api/dashboard/dna`, data);
    return response.data;
  },

  /**
   * Fetches active notifications log alert lists.
   */
  getNotifications: async (): Promise<TravelNotification[]> => {
    const response = await apiClient.get<TravelNotification[]>(`${API_BASE_URL}/api/dashboard/notifications`);
    return response.data;
  },
};

export default dashboardService;
