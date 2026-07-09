import apiClient from './apiClient';
import { API_BASE_URL } from '../constants';
import { DestinationBrief } from './destinationService';

export interface WishlistOut {
  id: number;
  user_id: number;
  destination_id: number;
  created_at: string;
  destination: DestinationBrief;
}

export const wishlistService = {
  addToWishlist: async (destinationId: number): Promise<WishlistOut> => {
    const response = await apiClient.post<WishlistOut>(
      `${API_BASE_URL}/api/wishlist/add`,
      { destination_id: destinationId }
    );
    return response.data;
  },

  removeFromWishlist: async (destinationId: number): Promise<void> => {
    await apiClient.delete(`${API_BASE_URL}/api/wishlist/remove/${destinationId}`);
  },

  getWishlist: async (): Promise<WishlistOut[]> => {
    const response = await apiClient.get<WishlistOut[]>(`${API_BASE_URL}/api/wishlist`);
    return response.data;
  },

  checkWishlist: async (destinationId: number): Promise<{ is_saved: boolean }> => {
    const response = await apiClient.get<{ is_saved: boolean }>(
      `${API_BASE_URL}/api/wishlist/check/${destinationId}`
    );
    return response.data;
  }
};

export default wishlistService;
