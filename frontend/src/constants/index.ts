/**
 * WanderWise Central Configuration & API Constants
 */

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    REGISTER: `${API_BASE_URL}/api/auth/register`,
    ME: `${API_BASE_URL}/api/auth/me`,
  },
  TRIPS: {
    BASE: `${API_BASE_URL}/api/trips`,
    GENERATE: `${API_BASE_URL}/api/trips/generate`,
    SAVE: `${API_BASE_URL}/api/trips/save`,
    SHARE: (id: string) => `${API_BASE_URL}/api/trips/${id}/share`,
  },
  DESTINATIONS: {
    SEARCH: `${API_BASE_URL}/api/destinations/search`,
    ATTRACTIONS: (destId: string) => `${API_BASE_URL}/api/destinations/${destId}/attractions`,
    FOOD: (destId: string) => `${API_BASE_URL}/api/destinations/${destId}/food`,
  },
  WEATHER: {
    CURRENT: (lat: number, lon: number) => `${API_BASE_URL}/api/weather/current?lat=${lat}&lon=${lon}`,
    FORECAST: (lat: number, lon: number) => `${API_BASE_URL}/api/weather/forecast?lat=${lat}&lon=${lon}`,
  },
};

// Application Asset Categories
export const ASSET_PATHS = {
  LOGO: '/assets/logo/logo.png',
  HERO_BG: '/assets/backgrounds/hero_bg.png',
  AI_ROBOT: '/assets/illustrations/ai_robot.png',
  BACKGROUNDS: '/assets/backgrounds',
  DESTINATIONS: '/assets/destinations',
  FOODS: '/assets/foods',
  ATTRACTIONS: '/assets/attractions',
  ICONS: '/assets/icons',
  ILLUSTRATIONS: '/assets/illustrations',
  AVATARS: '/assets/avatars',
};

// UI Page Limits and Default Pagination
export const DEFAULT_PAGE_LIMIT = 10;
export const RATE_LIMIT_RETRY_AFTER = 60000; // 1 minute retry window

// --- LANDING PAGE CONSTANTS ---

export interface Destination {
  id: string;
  title: string;
  location: string;
  rating: number;
  reviewsCount: string;
  description: string;
  image: string;
  budget: string;
}

export const TOP_DESTINATIONS: Destination[] = [
  {
    id: 'bali',
    title: 'Bali, Indonesia',
    location: 'Southeast Asia',
    rating: 4.8,
    reviewsCount: '2.3k reviews',
    description: 'Tropical beaches, historic temples, and lush volcanic mountain ridges.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
    budget: '$49 / day',
  },
  {
    id: 'santorini',
    title: 'Santorini, Greece',
    location: 'Cyclades Islands',
    rating: 4.9,
    reviewsCount: '1.8k reviews',
    description: 'Iconic whitewashed cliffside villages overlooking the azure Aegean Sea.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80',
    budget: '$79 / day',
  },
  {
    id: 'swiss-alps',
    title: 'Swiss Alps, Switzerland',
    location: 'Central Europe',
    rating: 4.9,
    reviewsCount: '1.2k reviews',
    description: 'Snow-capped heights, scenic cableways, and picturesque ski resorts.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
    budget: '$89 / day',
  },
  {
    id: 'kyoto',
    title: 'Kyoto, Japan',
    location: 'East Asia',
    rating: 4.7,
    reviewsCount: '1.6k reviews',
    description: 'Classical Buddhist temples, gardens, imperial palaces, and cherry blossoms.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
    budget: '$59 / day',
  },
];

export interface Feature {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export const FEATURES_LIST: Feature[] = [
  {
    id: 'ai-planning',
    title: 'AI Planning',
    description: 'Draft customizable schedules instantly matching your travel vibes.',
    tag: 'AI Trip Planner',
  },
  {
    id: 'smart-routes',
    title: 'Smart Routes',
    description: 'Optimize sightseeing transitions by geographical coordinates.',
    tag: 'Smart Recommendations',
  },
  {
    id: 'budget-friendly',
    title: 'Budget Friendly',
    description: 'Adjust plans matching your target price points and tier settings.',
    tag: 'Budget Friendly',
  },
  {
    id: 'weather-intel',
    title: 'Weather Intelligence',
    description: 'Predict outdoor states with packaging recommendations.',
    tag: 'Real-time Updates',
  },
  {
    id: 'hidden-gems',
    title: 'Hidden Gems',
    description: 'Discover popular food hotspots recommended by native experts.',
    tag: 'Local Experts',
  },
  {
    id: 'custom-itinerary',
    title: 'Personalized Itinerary',
    description: 'Keep full edit control of your schedules and share with friends.',
    tag: 'Tailored Options',
  },
];

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  avatar: string;
}

export const TESTIMONIALS_LIST: Testimonial[] = [
  {
    id: 'review-1',
    author: 'Sarah Jenkins',
    role: 'Solo Backpacker',
    rating: 5,
    comment: 'WanderWise made planning my vacation so easy and enjoyable! The culture guides were spot on.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 'review-2',
    author: 'David Chen',
    role: 'Digital Nomad',
    rating: 5,
    comment: 'The route optimizer saved me hours in Tokyo. Traveling from temple to temple felt extremely natural.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 'review-3',
    author: 'Elena Rostova',
    role: 'Family Vacationer',
    rating: 4.8,
    comment: 'Having weather alerts, packing tips, and local dining suggestions in one dashboard is a lifesaver.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
  },
];

export interface Stat {
  label: string;
  value: string;
  desc: string;
}

export const STATS_LIST: Stat[] = [
  { label: 'Trips Planned', value: '10,000+', desc: 'Optimized schedules built' },
  { label: 'Happy Travelers', value: '25,000+', desc: 'Active platform users' },
  { label: 'Countries Covered', value: '80+', desc: 'Global cities cataloged' },
  { label: 'Average Rating', value: '4.8 / 5', desc: 'From traveler reviews' },
];

export const CATEGORIES_LIST = [
  { name: 'Adventure', icon: 'Sparkles' },
  { name: 'Mountains', icon: 'Mountain' },
  { name: 'Beaches', icon: 'Waves' },
  { name: 'Luxury', icon: 'Gem' },
  { name: 'Family', icon: 'Users' },
  { name: 'Solo', icon: 'User' },
  { name: 'Road Trips', icon: 'Compass' },
  { name: 'International', icon: 'Globe' },
];
