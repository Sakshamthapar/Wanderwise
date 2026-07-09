import apiClient from './apiClient';
import { API_BASE_URL } from '../constants';

export interface DestinationBrief {
  id: number;
  title: string;
  country: string;
  location: string;
  rating: number;
  ai_score: number;
  budget_range: string;
  weather_temp: string;
  best_season: string;
  description: string;
  image_url: string;
}

export interface Attraction {
  id: number;
  name: string;
  rating: number;
  entry_fee: string;
  timings: string;
  duration: string;
  image_url: string;
  description?: string;
  category?: string;
  latitude?: number;
  longitude?: number;
  popularity_score?: number;
}

export interface Hotel {
  id: number;
  destination_id: number;
  name: string;
  category: string;
  rating: number;
  price_per_night: number;
  address: string;
  description: string;
  image_url: string;
  amenities: string;
}

export interface FoodGuide {
  id: number;
  name: string;
  is_veg: string;
  must_try: string;
  restaurants: string;
  image_url: string;
}

export interface CultureRule {
  id: number;
  festivals: string;
  traditions: string;
  language: string;
  currency: string;
  etiquette: string;
  dress_code: string;
}

export interface HiddenGem {
  id: number;
  title: string;
  description: string;
  category: string;
  image_url: string;
}

export interface DestinationDetails extends DestinationBrief {
  attractions: Attraction[];
  hotels: Hotel[];
  food_guides: FoodGuide[];
  culture_rules: CultureRule[];
  hidden_gems: HiddenGem[];
}

export interface ReviewSummary {
  pros: string[];
  cons: string[];
  sentiment: string;
  complaints: string[];
}

export interface BudgetDetails {
  accommodation: string;
  food: string;
  transport: string;
  activities: string;
  shopping: string;
  total: string;
}

export interface BudgetEstimator {
  budget: BudgetDetails;
  standard: BudgetDetails;
  luxury: BudgetDetails;
}

export const destinationService = {
  /**
   * Fetches autocomplete search suggestions from query string.
   */
  searchAutocomplete: async (q: string): Promise<string[]> => {
    const response = await apiClient.get<string[]>(`${API_BASE_URL}/api/destinations/search?q=${q}`);
    return response.data;
  },

  /**
   * Fetches filtered destinations lists.
   */
  exploreDestinations: async (
    budget?: string,
    style?: string,
    category?: string,
    sortBy?: string
  ): Promise<DestinationBrief[]> => {
    const params = new URLSearchParams();
    if (budget) params.append('budget', budget);
    if (style) params.append('style', style);
    if (category) params.append('category', category);
    if (sortBy) params.append('sort_by', sortBy);

    const response = await apiClient.get<DestinationBrief[]>(
      `${API_BASE_URL}/api/destinations/explore?${params.toString()}`
    );
    return response.data;
  },

  /**
   * Fetches complete destination metadata page details.
   */
  getDestinationDetails: async (id: number): Promise<DestinationDetails> => {
    const response = await apiClient.get<DestinationDetails>(`${API_BASE_URL}/api/destinations/${id}`);
    return response.data;
  },

  /**
   * Fetches AI summarized reviews feedback.
   */
  getReviewsSummary: async (id: number): Promise<ReviewSummary> => {
    const response = await apiClient.get<ReviewSummary>(`${API_BASE_URL}/api/destinations/${id}/reviews-summary`);
    return response.data;
  },

  /**
   * Fetches budget estimator matrices.
   */
  getBudgetEstimator: async (id: number): Promise<BudgetEstimator> => {
    const response = await apiClient.get<BudgetEstimator>(`${API_BASE_URL}/api/destinations/${id}/budget-estimator`);
    return response.data;
  },

  /**
   * Fetches suggested 3-day itinerary details.
   */
  getSuggestedItinerary: async (id: number): Promise<any[]> => {
    const response = await apiClient.get<any[]>(`${API_BASE_URL}/api/destinations/${id}/suggested-itinerary`);
    return response.data;
  },
};

export default destinationService;
