import apiClient from './apiClient';
import { API_BASE_URL } from '../constants';
import { Hotel, Attraction } from './destinationService';

export interface ItineraryItem {
  id: number;
  trip_id: number;
  day_number: number;
  time_slot: string;
  activity: string;
  location?: string;
  duration?: string;
  notes?: string;
}

export interface TripPreference {
  interests?: string;
  food: boolean;
  adventure: boolean;
  history: boolean;
  nature: boolean;
  photography: boolean;
  shopping: boolean;
  nightlife: boolean;
  luxury: boolean;
  wildlife: boolean;
  beaches: boolean;
  mountains: boolean;
  road_trip: boolean;
  hidden_gems: boolean;
}

export interface TripMember {
  id?: number;
  trip_id?: number;
  member_name: string;
  member_type?: string;
  adult: boolean;
  child: boolean;
}

export interface TripPlan {
  id: number;
  user_id: number;
  destination_id?: number;
  trip_name: string;
  destination_name: string;
  country: string;
  start_date: string; // YYYY-MM-DD
  end_date: string; // YYYY-MM-DD
  duration: number;
  travel_type: string;
  budget: number;
  currency: string;
  status: string;
  created_at: string;
  updated_at: string;
  preferences?: TripPreference;
  members: TripMember[];
  itinerary: ItineraryItem[];
  hotel?: Hotel;
  attractions: Attraction[];
  wishlist_suggestions: Attraction[];
  
  // Computed fields returned by API
  countdown_days: number;
  weather: string;
}

export interface TripCreatePayload {
  trip_name: string;
  destination_name: string;
  country: string;
  start_date: string;
  end_date: string;
  travel_type: string;
  budget: number;
  currency: string;
  status: string;
  destination_id?: number;
  preferences?: TripPreference;
  members?: TripMember[];
}

export interface TripUpdatePayload {
  trip_name?: string;
  destination_name?: string;
  country?: string;
  start_date?: string;
  end_date?: string;
  travel_type?: string;
  budget?: number;
  currency?: string;
  status?: string;
  destination_id?: number;
  preferences?: TripPreference;
  members?: TripMember[];
}

export const plannerService = {
  createTrip: async (payload: TripCreatePayload): Promise<TripPlan> => {
    const response = await apiClient.post<TripPlan>(`${API_BASE_URL}/api/planner/create`, payload);
    return response.data;
  },

  getHistory: async (): Promise<TripPlan[]> => {
    const response = await apiClient.get<TripPlan[]>(`${API_BASE_URL}/api/planner/history`);
    return response.data;
  },

  getTrip: async (id: number): Promise<TripPlan> => {
    const response = await apiClient.get<TripPlan>(`${API_BASE_URL}/api/planner/${id}`);
    return response.data;
  },

  updateTrip: async (id: number, payload: TripUpdatePayload): Promise<TripPlan> => {
    const response = await apiClient.put<TripPlan>(`${API_BASE_URL}/api/planner/${id}`, payload);
    return response.data;
  },

  deleteTrip: async (id: number): Promise<void> => {
    await apiClient.delete(`${API_BASE_URL}/api/planner/${id}`);
  },

  duplicateTrip: async (id: number): Promise<TripPlan> => {
    const response = await apiClient.post<TripPlan>(`${API_BASE_URL}/api/planner/${id}/duplicate`);
    return response.data;
  },

  patchStatus: async (id: number, status: string): Promise<TripPlan> => {
    const response = await apiClient.patch<TripPlan>(`${API_BASE_URL}/api/planner/${id}/status`, { status });
    return response.data;
  },

  addItineraryItem: async (tripId: number, payload: Omit<ItineraryItem, 'id' | 'trip_id'>): Promise<ItineraryItem> => {
    const response = await apiClient.post<ItineraryItem>(`${API_BASE_URL}/api/planner/${tripId}/itinerary`, payload);
    return response.data;
  },

  updateItineraryItem: async (itemId: number, payload: Partial<ItineraryItem>): Promise<ItineraryItem> => {
    const response = await apiClient.put<ItineraryItem>(`${API_BASE_URL}/api/planner/itinerary/${itemId}`, payload);
    return response.data;
  },

  deleteItineraryItem: async (itemId: number): Promise<void> => {
    await apiClient.delete(`${API_BASE_URL}/api/planner/itinerary/${itemId}`);
  },

  reorderItineraryItems: async (tripId: number, payload: ItineraryItem[]): Promise<ItineraryItem[]> => {
    const response = await apiClient.put<ItineraryItem[]>(`${API_BASE_URL}/api/planner/${tripId}/itinerary/reorder`, payload);
    return response.data;
  },

  getPrefillData: async (destId: number): Promise<any> => {
    const response = await apiClient.get<any>(`${API_BASE_URL}/api/planner/prefill/${destId}`);
    return response.data;
  }
};

export default plannerService;
